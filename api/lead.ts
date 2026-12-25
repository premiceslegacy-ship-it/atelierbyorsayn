export const config = { runtime: "edge" };

const MAX_CORPS = 12_000;
const SOURCES = ["Ads", "Organique", "Home", "Autre"];
const OFFERS = ["Clé en main (2 500 €)", "Abonnement Pro/Expert", "Page métier", "Blog / contenu", "Home", "Autre"];
const SITE_METIERS = [
  "Électricien", "Plombier / CVC", "Menuisier", "Peintre / Plâtrier", "Tôlier / Métallier",
  "Paysagiste", "Maçon / Rénovation", "Couvreur / Zingueur", "Charpentier bois", "Carreleur / Mosaïste",
  "Tôlerie", "Chaudronnerie", "Métallerie sur mesure", "Serrurerie", "Autre",
];
const METAUX_TRAVAILLES = ["Aluminium", "Cuivre", "Zinc", "Inox", "Acier", "Plusieurs"];
const BTP_DOULEURS = [
  "Mes devis partent trop tard",
  "Je cours après mes impayés",
  "Je ne sais pas si mes chantiers sont rentables",
  "Je passe mes soirées sur l'administratif",
  "Je perds du temps à tout recalculer à la main",
];
const CHAMPS: Record<string, true> = {
  key: true, prenom: true, entreprise: true, telephone: true, email: true, source: true, offer: true, metier: true,
  metaux: true, douleurs: true, page: true, utm_source: true, utm_medium: true, utm_campaign: true, utm_content: true, utm_term: true,
};
type LeadPayload = Record<string, unknown>;
type Lecture = { payload: LeadPayload } | { error: string; status: number };

const reponse = (corps: unknown, status = 200) => Response.json(corps, { status });
const sanitizeText = (value: unknown, maxLength: number): string =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength) : "";
const sanitizeSelect = (value: unknown, options: string[], fallback: string): string => {
  const text = sanitizeText(value, 120);
  return options.includes(text) ? text : fallback;
};
const sanitizeMultiSelect = (value: unknown, options: string[]): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && options.includes(item)) : [];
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
  if (Object.keys(payload).some((cle) => !Object.prototype.hasOwnProperty.call(CHAMPS, cle))) return reponse({ error: "Unknown lead field" }, 400);
  if (sanitizeText(payload.key, 40) !== "general") return reponse({ error: "Unknown lead target" }, 400);

  const prenom = sanitizeText(payload.prenom, 80);
  const telephone = sanitizeText(payload.telephone, 40);
  if (!prenom || telephone.replace(/\D/g, "").length < 9 || telephone.replace(/\D/g, "").length > 15) {
    return reponse({ error: "Missing or invalid required fields" }, 400);
  }
  const entreprise = sanitizeText(payload.entreprise, 160);
  const email = lireTexte(payload, "email", 254);
  const source = sanitizeSelect(payload.source, SOURCES, "Organique");
  const offer = sanitizeSelect(payload.offer, OFFERS, "Autre");
  const metierBrut = sanitizeText(payload.metier, 60);
  const metier = SITE_METIERS.includes(metierBrut) ? metierBrut : "";
  const metaux = sanitizeMultiSelect(payload.metaux, METAUX_TRAVAILLES).slice(0, METAUX_TRAVAILLES.length);
  const douleurs = sanitizeMultiSelect(payload.douleurs, BTP_DOULEURS).slice(0, BTP_DOULEURS.length);
  const page = lireTexte(payload, "page", 400, "/");
  const utm_source = lireTexte(payload, "utm_source", 120);
  const utm_medium = lireTexte(payload, "utm_medium", 120);
  const utm_campaign = lireTexte(payload, "utm_campaign", 120);
  const utm_content = lireTexte(payload, "utm_content", 120);
  const utm_term = lireTexte(payload, "utm_term", 120);
  if (email === null || page === null || utm_source === null || utm_medium === null || utm_campaign === null || utm_content === null || utm_term === null) return reponse({ error: "Invalid lead field" }, 400);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return reponse({ error: "Invalid email" }, 400);
  if (!page.startsWith("/") || page.startsWith("//") || /[?#\\\s]/u.test(page)) return reponse({ error: "Invalid page" }, 400);

  const destination = process.env.ATELIER_DEMANDE_URL?.trim() || "https://rdv.orsayn.fr/api/demande/atelier";
  const demande = {
    prenom, entreprise, telephone, email, source, offer, metier, metaux, douleurs, page,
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
