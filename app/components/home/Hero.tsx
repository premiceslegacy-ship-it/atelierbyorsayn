import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { DemoJobOption, DemoQuote } from "./demo";
import { HOME_DEMO_JOBS } from "./demo";
import { TrialLink } from "./CTA";
import { VoiceQuoteDemo } from "./VoiceQuoteDemo";
import styles from "./Hero.module.css";

const HOME_TITLE = <>Rentrez <em>sans devis à retaper.</em></>;
const HOME_TEXT = "Dictez le chantier. Relisez le devis, puis envoyez-le.";

export function Hero({
  title = HOME_TITLE,
  text = HOME_TEXT,
  quote = HOME_DEMO_JOBS[0].quote,
  jobs = HOME_DEMO_JOBS,
  titleId = "home-title",
}: {
  title?: ReactNode;
  text?: string;
  quote?: DemoQuote;
  jobs?: readonly DemoJobOption[];
  titleId?: string;
}) {
  return (
    <section className={styles.hero} aria-labelledby={titleId}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <h1 id={titleId}>{title}</h1>
          <p className={styles.lead} data-utile="suite">{text}</p>
          <div className={styles.actions}>
            <TrialLink source="hero-trial" primary />
            <a className={styles.offerLink} href="#tarifs">Voir l’offre clé en main<ArrowRight aria-hidden="true" /></a>
          </div>
        </div>
        <VoiceQuoteDemo jobs={jobs} initialQuote={quote} />
      </div>
    </section>
  );
}
