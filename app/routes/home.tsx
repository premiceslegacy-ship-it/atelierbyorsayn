import type { MetaFunction } from "react-router";
import HomePage from "../components/HomePage";
import { StructuredData } from "../components/StructuredData";
import { FAQ_ITEMS, PRICING_TIERS, SETUP_PRICE, SITE_URL, TRIAL_DAYS } from "../data/site";

export const meta: MetaFunction = () => [
  { title: "Atelier : Le logiciel de gestion des artisans du BTP" },
  { name: "description", content: "Devis, factures, relances et suivi de chantier pour les artisans du BTP. Sarah aide à préparer certaines tâches à partir des informations disponibles ; vous vérifiez et gardez la main sur l'envoi." },
  { name: "robots", content: "index, follow" },
  { property: "og:title", content: "Atelier : Une secrétaire métier dans votre poche" },
  { property: "og:description", content: "Devis, factures et suivi de chantier. Sarah prépare des brouillons ; vous relisez et gardez la main sur l'envoi." },
  { property: "og:type", content: "website" },
  { property: "og:url", content: `${SITE_URL}/` },
  { property: "og:image", content: `${SITE_URL}/og-image-home.jpg` },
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
          name: "Atelier - On s'occupe de tout",
          price: SETUP_PRICE,
          priceCurrency: "EUR",
          description: "Configuration métier, reprise du catalogue, prise en main guidée, 14 jours de support prioritaire et accès sans abonnement mensuel.",
        },
        ...PRICING_TIERS.map((tier) => ({
          "@type": "Offer",
          name: `Atelier ${tier.name}`,
          price: tier.price,
          priceCurrency: "EUR",
          priceSpecification: { "@type": "UnitPriceSpecification", price: tier.price, priceCurrency: "EUR", unitText: "mois" },
          description: tier.trial
            ? `Sans frais de départ. Pro offert pendant ${TRIAL_DAYS} jours sans carte bancaire et sans prélèvement automatique à l'expiration.`
            : "Sans frais de départ. Pas d'essai gratuit automatique ; le checkout Stripe est généré après l'onboarding.",
        })),
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];

export default function HomeRoute() {
  return <HomePage structuredData={<StructuredData data={schemas} />} />;
}
