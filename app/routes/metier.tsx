import { useState } from "react";
import { data, Link, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from "react-router";
import { ArrowRight, Plus, ChevronRight } from "lucide-react";
import { getMetierBySlug } from "@legacy/data/metiers";
import { SiteShell } from "../components/Shell";
import { StructuredData } from "../components/StructuredData";
import { buildTradeWhatsAppUrl, SITE_URL, TRADE_SIMULATOR_PROFILES } from "../data/site";
import { Pricing } from "../components/Pricing";
import { LeadCaptureModal } from "../components/LeadCaptureModal";
import { OpenLeadModalContext } from "../lib/leadModal";
import { getMetierLeadConfig, getSetupLeadConfig } from "../data/leadForms";
import { ChantierScene, MarginScene } from "../components/AppVignettes";
import { ProductOverview } from "../components/ProductOverview";
import styles from "../components/Marketing.module.css";

export function loader({ params, request }: LoaderFunctionArgs) {
  const slug = params.slug ?? new URL(request.url).pathname.split("/").filter(Boolean)[0] ?? "";
  const metier = getMetierBySlug(slug);
  if (!metier) throw data("Métier introuvable", { status: 404 });
  return { metier };
}

export const meta: MetaFunction<typeof loader> = ({ data: routeData }) => {
  if (!routeData) return [{ title: "Atelier pour les artisans du BTP" }];
  const { metier } = routeData;
  const url = `${SITE_URL}/${metier.slug}`;
  return [
    { title: metier.seo.title },
    { name: "description", content: metier.seo.description },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: metier.seo.title },
    { property: "og:description", content: metier.seo.description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { tagName: "link", rel: "canonical", href: url },
  ];
};


export default function MetierRoute() {
  const { metier } = useLoaderData<typeof loader>();
  const generalLeadConfig = getMetierLeadConfig(metier.slug, metier.metier);
  const setupLeadConfig = getSetupLeadConfig(metier.metier);
  const [leadModalSource, setLeadModalSource] = useState<string | null>(null);
  const isSetupLead = leadModalSource?.endsWith("-done-for-you") ?? false;
  const leadConfig = isSetupLead ? setupLeadConfig : generalLeadConfig;
  const whatsappUrl = buildTradeWhatsAppUrl(metier.whatsapp, undefined, metier.whatsappHook, leadModalSource ?? "metier");
  // Ces CTA pointent vers une section de la page courante : une ancre locale
  // évite une navigation de document qui peut réinitialiser le scroll avant
  // que le hash du simulateur soit traité.
  const pricingHref = "#tarifs";

  const whatsAppCta = (source: string, className: string, children: React.ReactNode) => (
    <button type="button" className={className} onClick={() => setLeadModalSource(source)}>
      {children}
    </button>
  );
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `Atelier pour ${metier.metier}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: metier.seo.description,
      url: `${SITE_URL}/${metier.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: metier.metier, item: `${SITE_URL}/${metier.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: metier.faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ];
  return (
    <OpenLeadModalContext.Provider value={setLeadModalSource}>
      <SiteShell onWhatsAppClick={() => setLeadModalSource("navbar")}>
        <StructuredData data={schema} />
        <main className={styles.page}>
          <nav className={styles.breadcrumbs} aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link><ChevronRight aria-hidden="true" /><span aria-current="page">{metier.metier}</span>
          </nav>
          <section className={styles.tradeHero} aria-labelledby="trade-title">
            <div className={styles.heroCopy}>
              <h1 id="trade-title">{metier.hero.headline}</h1>
              <p>{metier.hero.subheadline}</p>
              {whatsAppCta(`hero-${metier.slug}`, styles.primary, <>Demander une démo <ArrowRight aria-hidden="true" /></>)}
              <a className={styles.heroSecondary} href={pricingHref}>Voir les tarifs <ArrowRight aria-hidden="true" /></a>
            </div>
            <div><ChantierScene /><p className={styles.exampleNote}>Exemple : salle de bain.</p></div>
          </section>
          <ProductOverview />
          <section className={styles.costs} aria-labelledby="trade-margin-title">
            <div className={styles.costsInner}>
              <h2 id="trade-margin-title">Vérifiez ce que<br />le chantier vous laisse.</h2>
              <MarginScene />
              <p className={styles.exampleNote}>Exemple illustré : salle de bain Maison Martin. Montants HT.</p>
            </div>
          </section>
          <Pricing sourceSuffix={metier.slug} note={metier.pricingNote} simulatorProfile={TRADE_SIMULATOR_PROFILES[metier.slug]} />
          <section className={styles.faq} aria-labelledby="trade-faq-title">
            <h2 id="trade-faq-title">Avant de démarrer.</h2>
            <div>{metier.faq.map((item) => <details key={item.question}><summary>{item.question}<Plus aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>
          </section>
          <section className={styles.closing}>
            <h2>Voyons Atelier<br />avec vos chantiers.</h2>
            <p>Une présentation avec Samuel, adaptée à votre entreprise.</p>
            {whatsAppCta(`metier-closing-${metier.slug}`, styles.primary, <>Demander une démo <ArrowRight aria-hidden="true" /></>)}
          </section>
        </main>
        <LeadCaptureModal
          open={leadModalSource !== null}
          onClose={() => setLeadModalSource(null)}
          whatsappUrl={whatsappUrl}
          config={leadConfig}
          trackingSource={leadModalSource ? `metier-${leadModalSource}-${metier.slug}` : ""}
        />
      </SiteShell>
    </OpenLeadModalContext.Provider>
  );
}
