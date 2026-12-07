export type MarketingConsent = "unknown" | "granted" | "denied";
type StoredConsent = { choice: Exclude<MarketingConsent, "unknown">; expiresAt: number };

const STORAGE_KEY = "atelier:marketing-consent:v1";
const CHANGE_EVENT = "atelier:marketing-consent-changed";
export const MARKETING_PREFERENCES_EVENT = "atelier:marketing-preferences-open";
const RETENTION_MS = 180 * 24 * 60 * 60 * 1000;
let volatileChoice: StoredConsent | null = null;

export function browserRejectsMarketing(): boolean {
  return typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

function readConsentRecord(): StoredConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const stored: unknown = volatileChoice ?? JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!stored || typeof stored !== "object") return null;
    const record = stored as Partial<StoredConsent>;
    return (record.choice === "granted" || record.choice === "denied") &&
      typeof record.expiresAt === "number" && Number.isFinite(record.expiresAt)
      ? record as StoredConsent : null;
  } catch {
    return null;
  }
}

export function getMarketingConsent(): MarketingConsent {
  if (typeof window === "undefined") return "unknown";
  if (browserRejectsMarketing()) return "denied";
  const record = readConsentRecord();
  return record && record.expiresAt > Date.now() ? record.choice : "unknown";
}

export const getServerMarketingConsent = (): MarketingConsent => "unknown";

export function subscribeMarketingConsent(onChange: () => void): () => void {
  let expiryTimer: number | undefined;
  const notify = () => {
    window.clearTimeout(expiryTimer);
    const record = readConsentRecord();
    const remaining = record ? record.expiresAt - Date.now() : 0;
    if (remaining > 0) {
      // Les navigateurs limitent un délai à un entier signé de 32 bits.
      expiryTimer = window.setTimeout(() => {
        applyPixelConsent();
        notify();
      }, Math.min(remaining, 2_147_483_647));
    }
    onChange();
  };
  const onExternalChange = () => {
    applyPixelConsent();
    notify();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    volatileChoice = null;
    onExternalChange();
  };
  window.addEventListener(CHANGE_EVENT, notify);
  document.addEventListener("visibilitychange", onExternalChange);
  window.addEventListener("storage", onStorage);
  notify();
  return () => {
    window.clearTimeout(expiryTimer);
    window.removeEventListener(CHANGE_EVENT, notify);
    window.removeEventListener("storage", onStorage);
    document.removeEventListener("visibilitychange", onExternalChange);
  };
}

function clearMetaCookies() {
  const domains = window.location.hostname.split(".");
  for (const name of ["_fbp", "_fbc"]) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    if (/^[\d.]+$/.test(window.location.hostname)) continue;
    for (let index = 0; index < domains.length - 1; index++) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domains.slice(index).join(".")}; SameSite=Lax`;
    }
  }
}

function applyPixelConsent(): void {
  const allowed = getMarketingConsent() === "granted";
  try {
    window.fbq?.("consent", allowed ? "grant" : "revoke");
    if (!allowed) clearMetaCookies();
  } catch {
    // Recharger retire aussi un SDK déjà chargé qui refuserait la révocation.
    window.location.reload();
  }
}

export function setMarketingConsent(choice: Exclude<MarketingConsent, "unknown">): void {
  const record: StoredConsent = { choice, expiresAt: Date.now() + RETENTION_MS };
  volatileChoice = record;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    volatileChoice = null;
  } catch {
    // Le choix reste valable dans cette page si le navigateur refuse le stockage.
  }
  applyPixelConsent();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function openMarketingPreferences(): void {
  window.dispatchEvent(new Event(MARKETING_PREFERENCES_EVENT));
}
