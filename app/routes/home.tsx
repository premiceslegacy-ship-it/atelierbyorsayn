import type { MetaFunction } from "react-router";
import HomePage from "../components/HomePage";
import { StructuredData } from "../components/StructuredData";
import { PRICING_TIERS, SETUP_PRICE, SITE_URL, TRIAL_LIMITS } from "../data/site";
import { HOME_FAQ } from "../data/home";
import { getArticle, titleForDisplay } from "../lib/articles";

// Le catalogue et le corps des articles restent hors du JS de la page d’accueil.
export function loader() {
  const guides = [
    "calcul-marge-chantier-btp",
    "pre-metre-plan-ia-artisan-btp",
    "relancer-client-impaye-artisan-btp",
  ].map((slug) => {
    const article = getArticle(slug);
    if (!article) throw new Error(`Guide du journal non publié : ${slug}`);
    return { slug, title: titleForDisplay(article.title), heroImage: article.heroImage, readingMinutes: article.readingMinutes };
  });
  return { guides };
}

export const meta: MetaFunction = () => [
  { title: "Atelier : le devis à la voix pour les artisans du BTP" },
  { name: "description", content: "Dictez un chantier à Sarah, relisez le devis, puis envoyez-le. Atelier suit aussi l’équipe, le planning et la marge." },
  { name: "robots", content: "index, follow" },
  { property: "og:title", content: "Le devis part avant que vous quittiez le chantier. | Atelier" },
  { property: "og:description", content: "Un devis préparé à la voix, relu par vous et prêt à envoyer. Découvrez Atelier, l’outil des artisans du BTP." },
  { property: "og:type", content: "website" },
  { property: "og:url", content: `${SITE_URL}/` },
  { property: "og:image", content: `${SITE_URL}/product/og.jpg` },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { name: "twitter:card", content: "summary_large_image" },
  { tagName: "link", rel: "canonical", href: `${SITE_URL}/` },
];

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Orsayn",
    url: "https://orsayn.fr",
    founder: { "@type": "Person", name: "Samuel Mbeboura" },
    brand: { "@type": "Brand", name: "Atelier" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Atelier",
    url: SITE_URL,
    inLanguage: "fr-FR",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Atelier",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: "Logiciel de gestion et application métier avec assistante IA pour artisans du BTP : devis, factures, relances et suivi de chantier.",
    provider: { "@type": "Organization", name: "Orsayn" },
    offers: {
      "@type": "OfferCatalog",
      name: "Offres Atelier",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Atelier Clé en main",
          price: SETUP_PRICE,
          priceCurrency: "EUR",
          description: "Configuration métier, reprise du catalogue, prise en main guidée et 14 jours de support prioritaire. Aucun abonnement Atelier obligatoire ensuite ; IA facturée à l'usage.",
        },
        ...PRICING_TIERS.map((tier) => ({
          "@type": "Offer",
          name: `Atelier ${tier.name}`,
          price: tier.price,
          priceCurrency: "EUR",
          priceSpecification: { "@type": "UnitPriceSpecification", price: tier.price, priceCurrency: "EUR", unitText: "mois" },
          description: tier.trial
            ? `${tier.quotas.join(", ")}. Essai sans carte pour les entreprises éligibles : ${TRIAL_LIMITS}. Aucun prélèvement automatique à l'expiration.`
            : `${tier.quotas.join(", ")}. Sans frais de départ ni essai gratuit automatique.`,
        })),
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];

export default function HomeRoute() {
  return <HomePage structuredData={<StructuredData data={schemas} />} />;
}
