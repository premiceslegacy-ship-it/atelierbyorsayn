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
  /** Montant de la section et total affichés, dans la même unité que `totalLabel`. */
  section: number;
  total: number;
  totalLabel: "Total TTC" | "Total HT";
}

/** 1 234,5 → « 1 234,50 € » (espaces simples, comme dans l'app). */
export const euro = (value: number) =>
  `${value.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/[  ]/g, " ")} €`;

export const MARTIN_QUOTE: DemoQuote = {
  client: "Sophie Martin",
  title: "Rénovation complète de salle de bain",
  prompt: "Devis salle de bain pour Sophie Martin, faïence sur 12 m².",
  spoken: "Devis salle de bain pour Sophie Martin : dépose de la douche, receveur extra-plat avec paroi, faïence sur 12 m².",
  lines: [
    { label: "Dépose de l’ancienne douche et évacuation", short: "Dépose de l’ancienne douche", detail: "1 forfait × 480,00 €", amount: 480 },
    { label: "Receveur extra-plat, paroi et robinetterie", detail: "1 forfait × 2 450,00 €", amount: 2450 },
    { label: "Étanchéité et faïence murale", detail: "12 m² × 110,00 €", amount: 1320 },
  ],
  section: 4250,
  total: 4675,
  totalLabel: "Total TTC",
};

/** Devis d'exemple d'un métier : les lignes sont en HT, la TVA dépend du chantier. */
export function htQuote(quote: Omit<DemoQuote, "section" | "total" | "totalLabel">): DemoQuote {
  const sum = quote.lines.reduce((total, line) => total + line.amount, 0);
  return { ...quote, section: sum, total: sum, totalLabel: "Total HT" };
}
