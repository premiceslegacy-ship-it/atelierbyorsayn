export const config = { runtime: "edge" };

const MAX_CORPS = 12_000;
const CHAMPS = new Set([
  "key", "prenom", "entreprise", "telephone", "email", "source", "offer", "metier", "metaux", "douleurs", "page",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
]);
type LeadPayload = Record<string, unknown>;
type Lecture = { payload: LeadPayload } | { error: string; status: number };

const reponse = (corps: unknown, status = 200) => Response.json(corps, { status });
const sanitizeText = (value: unknown, maxLength: number): string =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength) : "";
const sanitizeListe = (value: unknown): string[] =>
  Array.isArray(value) ? value.map((item) => sanitizeText(item, 80)).filter(Boolean).slice(0, 8) : [];
const lireTexte = (payload: LeadPayload, cle: string, maximum: number, defaut = ""): string | null => {
  if (!(cle in payload)) return defaut;
  const valeur = payload[cle];
  if (typeof valeur !== "string" || valeur.length > maximum) return null;
  return sanitizeText(valeur, maximum);
};
const lirePayload = async (request: Request): Promise<Lecture> => {
  const annonce = request.headers.get("content-length");
  if (annonce && !/^\d+$/.test(annonce)) return { error: "Invalid JSON", status: 400 };
  if (annonce && Number(annonce) > MAX_CORPS) return { error: "Payload too large", status: 413 };
  const lecteur = request.body?.getReader();
  if (!lecteur) return { error: "Invalid JSON", status: 400 };
  const morceaux: Uint8Array[] = [];
  let taille = 0;
  try {
    while (true) {
      const { done, value } = await lecteur.read();
      if (done) break;
      taille += value.byteLength;
      if (taille > MAX_CORPS) {
        await lecteur.cancel().catch(() => undefined);
        return { error: "Payload too large", status: 413 };
      }
      morceaux.push(value);
    }
  } catch {
    return { error: "Invalid JSON", status: 400 };
  }
  const octets = new Uint8Array(taille);
  let offset = 0;
  for (const morceau of morceaux) {
    octets.set(morceau, offset);
    offset += morceau.byteLength;
  }
  try {
    const corps = JSON.parse(new TextDecoder().decode(octets)) as unknown;
    return corps && typeof corps === "object" && !Array.isArray(corps)
      ? { payload: corps as LeadPayload }
      : { error: "Invalid JSON", status: 400 };
  } catch {
    return { error: "Invalid JSON", status: 400 };
  }
};

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") return reponse({ error: "Method not allowed" }, 405);
  const lecture = await lirePayload(request);
  if ("error" in lecture) return reponse({ error: lecture.error }, lecture.status);
  const payload = lecture.payload;
  if (sanitizeText(payload.key, 40) !== "general") return reponse({ error: "Unknown lead target" }, 400);

  const prenom = sanitizeText(payload.prenom, 80);
  const telephone = sanitizeText(payload.telephone, 40);
  const entreprise = sanitizeText(payload.entreprise, 160);
  const email = lireTexte(payload, "email", 254);
  const source = sanitizeText(payload.source, 40) || "Organique";
  const offer = sanitizeText(payload.offer, 80) || "Autre";
  const metier = sanitizeText(payload.metier, 60);
  const metaux = sanitizeListe(payload.metaux);
  const douleurs = sanitizeListe(payload.douleurs);
  const page = lireTexte(payload, "page", 400, "/");
  const utm_source = lireTexte(payload, "utm_source", 120);
  const utm_medium = lireTexte(payload, "utm_medium", 120);
  const utm_campaign = lireTexte(payload, "utm_campaign", 120);
  const utm_content = lireTexte(payload, "utm_content", 120);
  const utm_term = lireTexte(payload, "utm_term", 120);
  if (email === null || page === null || utm_source === null || utm_medium === null || utm_campaign === null || utm_content === null || utm_term === null) return reponse({ error: "Invalid lead field" }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return reponse({ error: "Invalid email" }, 400);
  const chiffres = telephone.replace(/\D/g, "").length;
  if (!prenom || (telephone ? chiffres < 9 || chiffres > 15 : !email)) return reponse({ error: "Missing or invalid required fields" }, 400);
  if (!page.startsWith("/") || page.startsWith("//") || /[?#\\\s]/u.test(page)) return reponse({ error: "Invalid page" }, 400);

  const destination = process.env.ATELIER_DEMANDE_URL?.trim() || "https://rdv.orsayn.fr/api/demande/atelier";
  /** Un nouveau formulaire peut demander autre chose : le champ part tel quel, il arrive dans la fiche. */
  const libres = Object.fromEntries(Object.entries(payload).filter(([cle]) => !CHAMPS.has(cle)));
  const demande = {
    ...libres, prenom, entreprise, telephone, email, source, offer, metier, metaux, douleurs, page,
    utm_source, utm_medium, utm_campaign, utm_content, utm_term,
  };
  for (let tentative = 0; tentative < 2; tentative++) {
    try {
      const resultat = await fetch(destination, {
        method: "POST",
        // Le runtime Edge de Vercel refuse redirect: "error" et ferait échouer chaque envoi.
        redirect: "manual",
        signal: AbortSignal.timeout(5_000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(demande),
      });
      if (resultat.ok) return reponse({ ok: true });
    } catch {
      // Une seule reprise, puis le formulaire garde son état d'échec.
    }
  }
  return reponse({ error: "Lead service error" }, 502);
}
