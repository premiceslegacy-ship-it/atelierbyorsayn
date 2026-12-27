import { useState } from "react";
import { data, useLoaderData, type LoaderFunctionArgs, type MetaFunction } from "react-router";
import { getMetierBySlug } from "@legacy/data/metiers";
import { SiteShell } from "../components/Shell";
import { StructuredData } from "../components/StructuredData";
import { buildTradeWhatsAppUrl, SITE_URL } from "../data/site";
import { Pricing } from "../components/Pricing";
import { LeadCaptureModal } from "../components/LeadCaptureModal";
import { OpenLeadModalContext } from "../lib/leadModal";
import { getMetierLeadConfig, getSetupLeadConfig } from "../data/leadForms";
import { Closing } from "../components/home/Closing";
import { Faq } from "../components/home/Faq";
import { Hero } from "../components/home/Hero";
import { LivingQuote } from "../components/home/LivingQuote";
import { Notes } from "../components/home/Notes";
import { Features, Steps } from "../components/home/TradeSections";
import { htQuote, tradeDemoJobs } from "../components/home/demo";
import { METIER_COMMON_FAQ } from "../data/home";
import { useLiquidGlass } from "../lib/useLiquidGlass";
import h from "../components/home/Home.module.css";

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
  const quote = htQuote(metier.quote);
  const faq = [...metier.faq, ...METIER_COMMON_FAQ];
  useLiquidGlass();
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
      mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ];
  return (
    <OpenLeadModalContext.Provider value={setLeadModalSource}>
      <SiteShell night onWhatsAppClick={() => setLeadModalSource("navbar")}>
        <StructuredData data={schema} />
        <main className={h.page}>
          <Hero
            titleId="trade-title"
            title={<>{metier.hero.headline} <em>{metier.hero.accent}</em></>}
            text={metier.hero.subheadline}
          >
            <div className={h.demo}><LivingQuote key={metier.slug} jobs={tradeDemoJobs(metier.slug, metier.metier, quote)} /></div>
          </Hero>
          <Features copy={metier.vignettes} quote={quote} />
          <Steps />
          <div className={h.pricingBand}><Pricing sourceSuffix={metier.slug} sourceNote={1} /></div>
          <Faq items={faq} title="Avant de démarrer." source={`metier-${metier.slug}`} />
          <Closing />
          <Notes />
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
