/** Devis de démonstration montré dans l'écran du devis, la dictée à Sarah et la carte Sarah. */
export interface DemoQuoteLine { label: string; short?: string; detail: string; amount: number }
export interface DemoQuote {
  client: string;
  title: string;
  /** Ce que l'artisan dicte à Sarah, en une phrase de chat. */
  prompt: string;
  /** Version longue de la dictée, lue dans la scène vocale. */
  spoken?: string;
  lines: DemoQuoteLine[];
  /** Somme HT des lignes, avant application de la TVA éventuelle. */
  section: number;
  total: number;
  totalLabel: "Total TTC" | "Total HT";
}

export type DemoJobOption = { id: string; label: string; quote: DemoQuote };

/** 1 234,5 → « 1 234,50 € » (espaces simples, comme dans l'app). */
const currency = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const euro = (value: number) => `${currency.format(value).replace(/[  ]/g, " ")} €`;

export const INITIAL_LENGTH = 480;
const removal = { label: "Dépose de l’ancienne douche et évacuation", short: "Dépose de l’ancienne douche", detail: "1 forfait × 480,00 €", amount: 480 };
const shower = { label: "Receveur extra-plat, paroi et robinetterie", detail: "1 forfait × 2 450,00 €", amount: 2450 };
const surface = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 3 });

export interface MartinQuote extends DemoQuote {
  area: string;
  tax: number;
  totalLabel: "Total TTC";
}

/** Un centimètre de mur de 2,50 m de haut à 110 €/m² vaut 275 centimes HT. */
export function martinQuote(length: number): MartinQuote {
  const area = `${surface.format(length / 40)} m²`;
  const tiling = length * 275;
  const subtotal = (removal.amount + shower.amount) * 100 + tiling;
  const tax = Math.round(subtotal / 10);
  return {
    client: "Sophie Martin",
    title: "Rénovation complète de salle de bain",
    prompt: `Devis salle de bain pour Sophie Martin, faïence sur ${area}.`,
    spoken: `Pour Sophie Martin, dépose de la douche, receveur extra-plat avec paroi et ${area} de faïence.`,
    lines: [
      removal,
      shower,
      { label: "Étanchéité et faïence murale", detail: `${area} × 110,00 €`, amount: tiling / 100 },
    ],
    area,
    section: subtotal / 100,
    tax: tax / 100,
    total: (subtotal + tax) / 100,
    totalLabel: "Total TTC",
  };
}

export const MARTIN_QUOTE = martinQuote(INITIAL_LENGTH);

/** Devis d'exemple d'un métier : les lignes sont en HT, la TVA dépend du chantier. */
export function htQuote(quote: Omit<DemoQuote, "section" | "total" | "totalLabel">): DemoQuote {
  const sum = quote.lines.reduce((total, line) => total + line.amount, 0);
  return { ...quote, section: sum, total: sum, totalLabel: "Total HT" };
}

export const HOME_DEMO_JOBS: readonly DemoJobOption[] = [
  { id: "salle-de-bain", label: "Salle de bain", quote: MARTIN_QUOTE },
  {
    id: "peintre",
    label: "Peinture",
    quote: htQuote({
      client: "Julie Bernard",
      title: "Salon et chambre",
      prompt: "Devis pour Julie Bernard : peinture du salon et de la chambre, 64 m² de murs.",
      spoken: "Devis pour Julie Bernard : préparation et peinture deux couches du salon et de la chambre, soixante-quatre mètres carrés de murs.",
      lines: [
        { label: "Préparation des murs", detail: "64 m² × 10,00 €", amount: 640 },
        { label: "Peinture deux couches", detail: "64 m² × 18,00 €", amount: 1152 },
        { label: "Protection et remise en état", detail: "1 forfait × 180,00 €", amount: 180 },
      ],
    }),
  },
  {
    id: "electricien",
    label: "Tableau électrique",
    quote: htQuote({
      client: "Marc Garcia",
      title: "Remise aux normes du tableau",
      prompt: "Devis pour Marc Garcia : nouveau tableau, huit prises et mise à la terre.",
      spoken: "Devis pour Marc Garcia : remplacement du tableau électrique, huit prises sur lignes dédiées et mise à la terre.",
      lines: [
        { label: "Tableau électrique 3 rangées, pose et câblage", short: "Tableau électrique 3 rangées", detail: "1 forfait × 1 280,00 €", amount: 1280 },
        { label: "Huit prises sur lignes dédiées", detail: "8 u × 120,00 €", amount: 960 },
        { label: "Mise à la terre et liaison équipotentielle", short: "Mise à la terre", detail: "1 forfait × 420,00 €", amount: 420 },
      ],
    }),
  },
];

export function tradeDemoJobs(slug: string, metier: string, quote: DemoQuote): DemoJobOption[] {
  return [
    { id: `trade-${slug}`, label: metier.split(" / ")[0], quote },
    ...HOME_DEMO_JOBS.filter((job) => job.id !== slug).slice(0, 2),
  ];
}
