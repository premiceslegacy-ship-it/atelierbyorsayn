import { useContext, useState, type ReactNode } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { OpenLeadModalContext } from "../lib/leadModal";
import { buildWhatsAppUrl } from "../data/site";
import { HOME_FAQ } from "../data/home";
import { SiteShell } from "./Shell";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { HOME_LEAD_CONFIG, SETUP_LEAD_CONFIG } from "../data/leadForms";
import { ChantierScene, MarginScene } from "./AppVignettes";
import { Pricing } from "./Pricing";
import { ProductOverview } from "./ProductOverview";
import styles from "./Marketing.module.css";

function DemoRequest({ source }: { source: string }) {
  const openModal = useContext(OpenLeadModalContext);
  return <button type="button" className={styles.primary} onClick={() => openModal(source)}>Demander une démo <ArrowRight aria-hidden="true" /></button>;
}

export default function HomePage({ structuredData }: { structuredData?: ReactNode }) {
  const [leadModalSource, setLeadModalSource] = useState<string | null>(null);
  const isSetupLead = leadModalSource?.endsWith("-done-for-you") ?? false;
  return (
    <OpenLeadModalContext.Provider value={setLeadModalSource}>
      <SiteShell onWhatsAppClick={() => setLeadModalSource("navbar")}>
        {structuredData}
        <main className={styles.page}>
          <section className={styles.hero} aria-labelledby="home-title">
            <div className={styles.heroCopy}>
              <h1 id="home-title"><span>Vos chantiers,</span><span>du devis au règlement.</span></h1>
              <p>Devis, heures, achats et factures réunis par chantier. Pour les artisans et les équipes du bâtiment.</p>
              <DemoRequest source="hero" />
              <a className={styles.heroSecondary} href="#tarifs">Voir les tarifs <ArrowRight aria-hidden="true" /></a>
            </div>
            <ChantierScene />
          </section>

          <ProductOverview />

          <section className={styles.costs} aria-labelledby="costs-title">
            <div className={styles.costsInner}>
              <div className={styles.costsIntro}>
                <h2 id="costs-title">Ce que le chantier<br />vous laisse vraiment.</h2>
                <p>Vérifiez la marge provisoire avant de facturer.</p>
              </div>
              <MarginScene />
              <p className={styles.exampleNote}>Exemple illustré : salle de bain Maison Martin. Montants HT.</p>
            </div>
          </section>

          <Pricing />

          <section className={styles.faq} aria-labelledby="faq-title">
            <h2 id="faq-title">Avant de démarrer.</h2>
            <div>
              {HOME_FAQ.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<Plus aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={styles.closing} aria-labelledby="closing-title">
            <h2 id="closing-title">Voyons Atelier<br />avec vos chantiers.</h2>
            <p>Une présentation avec Samuel, adaptée à votre entreprise.</p>
            <DemoRequest source="closing" />
          </section>
        </main>
        <LeadCaptureModal
          open={leadModalSource !== null}
          onClose={() => setLeadModalSource(null)}
          whatsappUrl={buildWhatsAppUrl(undefined, leadModalSource ?? "site")}
          config={isSetupLead ? SETUP_LEAD_CONFIG : HOME_LEAD_CONFIG}
          trackingSource={leadModalSource ? `home-${leadModalSource}` : ""}
        />
      </SiteShell>
    </OpenLeadModalContext.Provider>
  );
}
