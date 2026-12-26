import { useState, type ReactNode } from "react";
import { buildWhatsAppUrl } from "../data/site";
import { HOME_NOTES } from "../data/home";
import { HOME_LEAD_CONFIG, SETUP_LEAD_CONFIG } from "../data/leadForms";
import { SiteShell } from "./Shell";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { Pricing } from "./Pricing";
import { Hero } from "./home/Hero";
import { Measure } from "./home/Measure";
import { Send } from "./home/Send";
import { Follow } from "./home/Follow";
import { Faq } from "./home/Faq";
import { Closing } from "./home/Closing";
import h from "./home/Landing.module.css";

function Notes() {
  return (
    <aside className={h.notes} aria-label="Sources" data-utile="fait">
      <ol>{HOME_NOTES.map((note, index) => <li key={note} id={`note-${index + 1}`}>{note}</li>)}</ol>
    </aside>
  );
}

export default function HomePage({ structuredData }: { structuredData?: ReactNode }) {
  const [leadModalSource, setLeadModalSource] = useState<string | null>(null);
  const isSetupLead = leadModalSource?.endsWith("-done-for-you") ?? false;
  return (
    <SiteShell onWhatsAppClick={() => setLeadModalSource("navbar")}>
      {structuredData}
      <main className={h.page}>
        <Hero />
        <Measure />
        <Send />
        <Follow />
        <Pricing sourceNote={1} />
        <Faq />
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
