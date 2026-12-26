import { useState, type CSSProperties, type ReactNode } from "react";
import { buildWhatsAppUrl } from "../data/site";
import { HOME_NOTES } from "../data/home";
import { HOME_LEAD_CONFIG, SETUP_LEAD_CONFIG } from "../data/leadForms";
import { SiteShell } from "./Shell";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { Pricing } from "./Pricing";
import { Hero } from "./home/Hero";
import { Faq } from "./home/Faq";
import { Closing } from "./home/Closing";
import { MarginFocusContent } from "./home/AppUI";
import { PocketScene } from "./home/Scenes";
import h from "./home/Landing.module.css";

const EVENINGS = [
  { day: "Lun", task: "Devis", minutes: 130 },
  { day: "Mar", task: "Relances", minutes: 150 },
  { day: "Mer", task: "Heures", minutes: 110 },
  { day: "Jeu", task: "Factures", minutes: 160 },
  { day: "Ven", task: "Devis", minutes: 105 },
  { day: "Sam", task: "Papiers", minutes: 146 },
];
const hm = (minutes: number) => `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`;
const longestEvening = Math.max(...EVENINGS.map((item) => item.minutes));

function Note({ n }: { n: number }) {
  return <sup className={h.noteRef}><a href={`#note-${n}`} aria-label={`Source ${n}`}>{n}</a></sup>;
}

function EveningPaperwork() {
  return (
    <section className={h.evening} aria-labelledby="evening-title">
      <div className={h.eveningHead}>
        <h2 id="evening-title">L’administratif rentre avec vous.</h2>
        <strong className={h.metric}>13 h 21<Note n={1} /></strong>
        <p className={h.metricCaption}>Moyenne hebdomadaire de gestion administrative et financière des TPE du BTP.</p>
      </div>
      <figure className={h.eveningFigure} role="img" aria-label="Exemple de répartition de 13 h 21 de gestion sur six jours de travail.">
        <div className={h.chart} aria-hidden="true">
          {EVENINGS.map((item) => (
            <div key={`${item.day}-${item.task}`} className={h.chartItem}>
              <span className={h.chartTask}>{item.task}</span>
              <span className={h.chartTrack}>
                <span className={h.chartBar} style={{ "--bar-height": `${(item.minutes / longestEvening) * 100}%` } as CSSProperties}><b>{hm(item.minutes)}</b></span>
              </span>
              <small>{item.day}</small>
            </div>
          ))}
        </div>
        <figcaption className={h.chartCaption} aria-hidden="true">Exemple de répartition</figcaption>
      </figure>
    </section>
  );
}

function MobileWork() {
  return (
    <section id="produit" className={h.work} aria-labelledby="work-title">
      <div className={h.workHead}>
        <h2 id="work-title">Le chantier et l’équipe, sur leur téléphone.</h2>
      </div>
      <figure className={h.workScene} role="img" aria-label="Maison Martin : Marc termine les réseaux d’eau, le chantier passe de 33 à 67 % et une photo est ajoutée.">
        <PocketScene />
      </figure>
    </section>
  );
}

function Margin() {
  return (
    <section className={h.margin} aria-labelledby="margin-title">
      <h2 id="margin-title">La marge avant la facture.</h2>
      <figure className={h.marginObject} role="img" aria-label="Dans l’onglet Argent de Maison Martin : marge sur budget de 29,8 %, coûts saisis de 2 984 euros pour un budget de 4 250 euros, sous la cible de 30 %.">
        <MarginFocusContent />
      </figure>
    </section>
  );
}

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
        <EveningPaperwork />
        <MobileWork />
        <Margin />
        <Pricing showSetupSteps sourceNote={2} />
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
