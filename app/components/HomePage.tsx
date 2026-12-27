import { useState, type ReactNode } from "react";
import { buildWhatsAppUrl } from "../data/site";
import { HOME_LEAD_CONFIG, SETUP_LEAD_CONFIG } from "../data/leadForms";
import { useLiquidGlass } from "../lib/useLiquidGlass";
import { OpenLeadModalContext } from "../lib/leadModal";
import { SiteShell } from "./Shell";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { Pricing } from "./Pricing";
import { Hero } from "./home/Hero";
import { AppHome } from "./home/AppHome";
import { LivingQuote } from "./home/LivingQuote";
import { Section } from "./home/Section";
import { HOME_DEMO_JOBS, INITIAL_LENGTH, martinQuote } from "./home/demo";
import { Notes } from "./home/Notes";
import { Trades } from "./home/Trades";
import { Measure } from "./home/Measure";
import { Send } from "./home/Send";
import { Follow } from "./home/Follow";
import { Invoices } from "./home/Invoices";
import { Faq } from "./home/Faq";
import { Journal } from "./home/Journal";
import { Closing } from "./home/Closing";
import h from "./home/Landing.module.css";

function QuoteStory() {
  const [length, setLength] = useState(INITIAL_LENGTH);
  const quote = martinQuote(length);
  return (
    <>
      <Section id="produit" title={<>Vous dictez. <span>Sarah chiffre.</span></>}>
        <LivingQuote jobs={HOME_DEMO_JOBS} measuredQuote={quote} />
      </Section>
      <Trades />
      <Measure length={length} setLength={setLength} quote={quote} />
      <Send key={length} quote={quote} />
      <Follow budget={quote.section} />
      <Invoices quote={quote} />
    </>
  );
}

export default function HomePage({ structuredData }: { structuredData?: ReactNode }) {
  const [leadModalSource, setLeadModalSource] = useState<string | null>(null);
  const isSetupLead = leadModalSource?.endsWith("-done-for-you") ?? false;
  useLiquidGlass();
  return (
    <SiteShell night onWhatsAppClick={() => setLeadModalSource("navbar")}>
      {structuredData}
      <main className={h.page}>
        <Hero><AppHome /></Hero>
        <QuoteStory />
        <OpenLeadModalContext.Provider value={setLeadModalSource}>
          <Pricing sourceNote={1} />
        </OpenLeadModalContext.Provider>
        <Faq />
        <Journal />
        <Closing />
        <Notes />
      </main>
      <LeadCaptureModal
        open={leadModalSource !== null}
        onClose={() => setLeadModalSource(null)}
        whatsappUrl={buildWhatsAppUrl(undefined, leadModalSource ?? "site")}
        config={isSetupLead ? SETUP_LEAD_CONFIG : HOME_LEAD_CONFIG}
        trackingSource={leadModalSource ? `home-${leadModalSource}` : ""}
      />
    </SiteShell>
  );
}
