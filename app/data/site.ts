export const SITE_URL = "https://www.atelier-btp.fr";
export const APP_URL = "https://app.atelier-btp.fr";
export const WHATSAPP_NUMBER = "33651664068";
export const META_PIXEL_ID = "1032268456078970";
export const AUTHOR = {
  name: "Samuel Mbeboura",
  url: "https://fr.linkedin.com/in/samuel-mbeboura-b28796293",
};

export type PricingTier = {
  id: "pro" | "expert";
  name: string;
  price: number;
  promise: string;
  audience: string;
  featured?: boolean;
  badge?: string;
  trial?: boolean;
  benefits: string[];
  quotas: string[];
};

export const TRIAL_DAYS = 7;

/** Offre clé en main : configuration métier, reprise du catalogue, prise en main guidée et 14 jours de support prioritaire. */
export const SETUP_PRICE = 2500;
/** Ancien prix du clé en main, affiché barré à côté du prix actuel. */
export const SETUP_PRICE_BEFORE = 3000;
/** Budget IA mensuel retenu pour comparer le clé en main aux abonnements (usage courant d'un artisan). */
export const SETUP_AI_MONTHLY = 5;

export type MarketSubscription = { name: string; plan: string; monthly: number };

/**
 * Abonnements publics de logiciels BTP, offre la plus proche d'Atelier, 1 utilisateur, HT, sans engagement
 * quand l'éditeur le propose. Relevé de décembre 2026 sur les pages tarifs et comparatifs publics.
 */
export const MARKET_SUBSCRIPTIONS: MarketSubscription[] = [
  { name: "EBP Bâtiment", plan: "Pro", monthly: 82 },
  { name: "Batappli", plan: "Artisan", monthly: 79 },
  { name: "Obat", plan: "Pro", monthly: 49 },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "pro",
    name: "Pro",
    price: 69,
    promise: "Une assistante IA pour préparer les tâches du quotidien.",
    audience: "Pour l'artisan actif et les petites équipes.",
    trial: true,
    benefits: [
      "Posez vos questions sur vos clients, chantiers et planning",
      "Vous pouvez lui parler à la voix, y compris en direct au téléphone",
      "Devis préparés par IA à partir d'un texte, d'un plan ou d'une photo",
      "Export PDF + XML Factur-X inclus ; la transmission dépend de votre plateforme agréée",
    ],
    quotas: ["120 échanges avec Sarah / mois", "60 analyses de devis / mois", "Pré-métrés sur plan sans quota mensuel", "60 minutes de conversation vocale en direct / mois"],
  },
  {
    id: "expert",
    name: "Expert",
    price: 169,
    promise: "Échanges et analyses de devis sans quota mensuel.",
    audience: "Pour les équipes qui veulent piloter sans angle mort.",
    featured: true,
    badge: "Le choix des équipes qui grandissent",
    benefits: [
      "Devis, relances et analyses par IA sans quota mensuel",
      "Conversation vocale en direct avec l'assistante : 5x plus de minutes qu'en Pro",
      "Export PDF + XML Factur-X inclus ; la transmission dépend de votre plateforme agréée",
    ],
    quotas: ["Échanges et analyses de devis illimités", "300 minutes de conversation vocale en direct / mois", "Extraction catalogue et imports illimités"],
  },
];

export type MaterialId = "fuel" | "drill" | "generator" | "saw" | "scaffold" | "tiles" | "compressor" | "trailer" | "excavator" | "van";

export type TradeSimulatorProfile = {
  materialEquivalents: { id: MaterialId; price: number; label: string }[];
};

/** Repères de dépenses propres à chaque métier, affichés dans le simulateur de la page métier. */
export const TRADE_SIMULATOR_PROFILES: Record<string, TradeSimulatorProfile> = {
  electricien: {
    materialEquivalents: [
      { id: "drill", price: 750, label: "une sertisseuse électrique professionnelle" },
      { id: "saw", price: 450, label: "un coffret de mesure et de repérage" },
      { id: "fuel", price: 150, label: "un plein de camionnette pour vos chantiers" },
    ],
  },
  plombier: {
    materialEquivalents: [
      { id: "compressor", price: 900, label: "une sertisseuse multicouche professionnelle" },
      { id: "drill", price: 500, label: "un détecteur de fuite ou caméra d'inspection" },
      { id: "fuel", price: 150, label: "un plein de camionnette d'intervention" },
    ],
  },
  menuisier: {
    materialEquivalents: [
      { id: "saw", price: 850, label: "une défonceuse ou scie à onglet professionnelle" },
      { id: "drill", price: 500, label: "un lot de quincaillerie pour vos prochains ouvrages" },
      { id: "fuel", price: 150, label: "un plein pour vos livraisons et prises de cotes" },
    ],
  },
  peintre: {
    materialEquivalents: [
      { id: "compressor", price: 800, label: "un pistolet airless professionnel" },
      { id: "scaffold", price: 650, label: "un échafaudage roulant" },
      { id: "fuel", price: 150, label: "un plein pour vos tournées de chantier" },
    ],
  },
  tolier: {
    materialEquivalents: [
      { id: "saw", price: 900, label: "une meuleuse professionnelle" },
      { id: "compressor", price: 700, label: "une bouteille de gaz et un jeu de consommables" },
      { id: "drill", price: 350, label: "un coffret de perçage métal" },
    ],
  },
  paysagiste: {
    materialEquivalents: [
      { id: "trailer", price: 900, label: "une remorque de chantier équipée" },
      { id: "saw", price: 700, label: "une débroussailleuse professionnelle" },
      { id: "fuel", price: 150, label: "un plein pour vos tournées multi-sites" },
    ],
  },
  macon: {
    materialEquivalents: [
      { id: "excavator", price: 900, label: "une journée de location de mini-pelle" },
      { id: "scaffold", price: 650, label: "un échafaudage roulant de chantier" },
      { id: "fuel", price: 150, label: "un plein pour l'utilitaire et les livraisons" },
    ],
  },
  couvreur: {
    materialEquivalents: [
      { id: "scaffold", price: 900, label: "une journée de location d'échafaudage" },
      { id: "tiles", price: 750, label: "une palette de tuiles" },
      { id: "fuel", price: 150, label: "un plein pour vos déplacements de chantier" },
    ],
  },
  charpentier: {
    materialEquivalents: [
      { id: "saw", price: 900, label: "une scie à onglet professionnelle" },
      { id: "trailer", price: 800, label: "une livraison de bois de structure" },
      { id: "drill", price: 450, label: "un coffret de perçage et de levage" },
    ],
  },
  carreleur: {
    materialEquivalents: [
      { id: "tiles", price: 900, label: "un lot de carrelage pour une salle de bain" },
      { id: "saw", price: 600, label: "une carrelette électrique professionnelle" },
      { id: "drill", price: 250, label: "un kit de préparation et de nivellement" },
    ],
  },
};

/** Accroche par section du site, injectée dans le message WhatsApp pour qualifier l'origine du contact. */
const SECTION_CONTEXT: Record<string, string> = {
  navbar: "je regardais votre site",
  "mobile-sticky": "je regardais votre site",
  benefits: "je viens de voir ce qu'Atelier change au quotidien",
  "proof-band": "je viens de voir les résultats d'autres artisans sur votre site",
  cases: "je viens de voir les témoignages d'artisans qui utilisent Atelier",
  faq: "j'avais une question après avoir lu votre FAQ",
  closing: "je regardais votre site",
};

function sectionHook(source: string, tradeLabel?: string, articleTitle?: string) {
  if (source.startsWith("article-")) return articleTitle ? `je viens de lire votre article "${articleTitle}"` : "je viens de lire votre article de blog";
  if (source.endsWith("-done-for-you")) return "je regardais votre offre clé en main";
  if (source.startsWith("pricing")) return "je regardais vos tarifs";
  if (source.startsWith("metier-problems-")) return `je me reconnais dans le quotidien d'un ${tradeLabel ?? "artisan"} que vous décrivez`;
  if (source.startsWith("metier-cases-")) return "je viens de voir les témoignages d'artisans qui utilisent Atelier";
  if (source.startsWith("metier-closing-")) return "je regardais votre page";
  if (source.startsWith("metier-")) return "je viens de voir votre page";
  return SECTION_CONTEXT[source] ?? "je regardais votre site";
}

export function buildWhatsAppUrl(tier?: PricingTier, source = "site", articleTitle?: string) {
  const details = tier
    ? `\n\nOffre envisagée : ${tier.name}, ${tier.price} € HT/mois d'abonnement`
    : "";
  const message = source === "hero"
    ? "Bonjour Samuel, je voudrais voir comment faire un devis avec mes prix dans Atelier. Quand seriez-vous disponible pour une démo ?"
    : `Bonjour Samuel, ${sectionHook(source, undefined, articleTitle)}, je suis intéressé par Atelier pour mon entreprise.${details}\n\nOn peut en parler ?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildTradeWhatsAppUrl(tradeLabel: string, tier?: PricingTier, hook?: string, source = "metier") {
  const details = tier
    ? ` L'offre ${tier.name} m'intéresse : ${tier.price} € HT/mois d'abonnement.`
    : "";
  const message = hook
    ? `${hook}\n\nMétier : ${tradeLabel}.${details}`
    : `Bonjour Samuel, ${sectionHook(source, tradeLabel)}, je suis ${tradeLabel} et je suis intéressé par ce qu'Atelier peut m'apporter.${details}\n\nOn peut en parler ?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildPricingSignupUrl(tier: PricingTier["id"]) {
  const params = new URLSearchParams({ mode: "signup", intent: tier === "pro" ? "trial" : "none", preferred: tier, source: "atelier-lp" });
  return `${APP_URL}/login?${params.toString()}`;
}


export const FAQ_ITEMS = [
  {
    question: "Est-ce que Sarah envoie des documents sans mon accord ?",
    answer: "Non. Sarah prépare, explique et propose. Un devis, une relance ou une action sensible reste soumis à votre validation avant envoi.",
  },
  {
    question: "Combien de temps faut-il pour démarrer ?",
    answer: "Avec l'essai, vous pouvez créer votre espace immédiatement et avancer à votre rythme. Avec l'offre clé en main, nous configurons votre métier, reprenons votre catalogue, vous montrons comment vous en servir en direct, puis restons prioritaires sur votre support pendant 14 jours.",
  },
  {
    question: "Atelier fonctionne-t-il sur téléphone ?",
    answer: "Oui. Atelier fonctionne dans le navigateur sur téléphone, tablette et ordinateur, sans logiciel lourd à installer.",
  },
  {
    question: "Setup ou abonnement, comment choisir ?",
    answer: `Deux façons de démarrer. À ${SETUP_PRICE.toLocaleString("fr-FR")} € HT, on s'occupe de tout : configuration métier, reprise du catalogue, prise en main guidée et 14 jours de support prioritaire, avec un accès sans abonnement mensuel. Pro à ${PRICING_TIERS[0].price} € HT/mois et Expert à ${PRICING_TIERS[1].price} € HT/mois vous permettent de démarrer vous-même. Pro est offert pendant ${TRIAL_DAYS} jours sans carte bancaire ; pour Expert, le checkout Stripe est généré après votre onboarding.`,
  },
  {
    question: "La facturation électronique est-elle prise en compte ?",
    answer: "Atelier prépare un PDF et un XML Factur-X à partir des informations disponibles. Ce fichier ne prouve pas à lui seul la conformité de chaque facture ni sa transmission. Sans connexion à la plateforme agréée intégrée, vous gérez les échanges auprès de la plateforme choisie par votre entreprise. Pour piloter réception et émission depuis Atelier, votre entreprise doit autoriser la connexion depuis son instance. La réception concerne septembre 2026 ; l'émission pour les artisans et TPE, septembre 2027.",
  },
];
