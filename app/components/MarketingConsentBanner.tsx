import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { browserRejectsMarketing, MARKETING_PREFERENCES_EVENT, setMarketingConsent, type MarketingConsent } from "../lib/marketingConsent";

export function MarketingConsentBanner({ consent }: { consent: MarketingConsent }) {
  const [ready, setReady] = useState(false);
  const [requested, setRequested] = useState(false);
  const noticeRef = useRef<HTMLElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const visible = ready && (consent === "unknown" || requested);
  const blockedByBrowser = browserRejectsMarketing();

  useEffect(() => {
    setReady(true);
    const open = () => {
      previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setRequested(true);
    };
    window.addEventListener(MARKETING_PREFERENCES_EVENT, open);
    return () => window.removeEventListener(MARKETING_PREFERENCES_EVENT, open);
  }, []);

  useEffect(() => {
    document.body.dataset.privacyNotice = visible ? "open" : "closed";
    if (visible && requested) noticeRef.current?.focus({ preventScroll: true });
    return () => { delete document.body.dataset.privacyNotice; };
  }, [visible, requested]);

  const choose = (choice: "granted" | "denied") => {
    setMarketingConsent(choice);
    setRequested(false);
    const previousFocus = previousFocusRef.current;
    previousFocusRef.current = null;
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  };

  if (!visible) return null;
  return (
    <section ref={noticeRef} className="privacy-consent" role="region" aria-labelledby="privacy-consent-title" tabIndex={-1} data-utile="fait" data-cadre-ouvert="bannière de consentement flottante, fond opaque">
      <h2 id="privacy-consent-title">Confidentialité et publicités</h2>
      <p>Avec votre accord, Meta mesure les visites et contacts issus de nos publicités. Refuser ne bloque ni le site ni les formulaires. <Link to="/confidentialite">Détails et gestion de votre choix</Link></p>
      {blockedByBrowser && <p>Votre navigateur demande de bloquer la mesure publicitaire.</p>}
      {requested && !blockedByBrowser && consent !== "unknown" && <p>Mesure publicitaire actuellement {consent === "granted" ? "autorisée" : "refusée"}.</p>}
      <div className="privacy-consent__actions">
        <button type="button" onClick={() => choose("denied")}>Refuser</button>
        <button type="button" onClick={() => choose("granted")} disabled={blockedByBrowser}>Accepter</button>
      </div>
    </section>
  );
}
