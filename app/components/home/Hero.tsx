import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { DemoJobOption, DemoQuote } from "./demo";
import { HOME_DEMO_JOBS } from "./demo";
import { TrialLink } from "./CTA";
import { LivingQuote } from "./LivingQuote";
import styles from "./Hero.module.css";

const HOME_TITLE = <>Le devis part <em>avant que vous quittiez le chantier.</em></>;
const HOME_TEXT = "Vous dictez, Atelier chiffre avec vos prix.";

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
      <div className={styles.copy}>
        <h1 id={titleId}>{title}</h1>
        <p data-utile="suite">{text}</p>
        <div className={styles.actions}>
          <TrialLink source="hero-trial" primary />
          <a href="#tarifs">Le clé en main<ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
      <LivingQuote jobs={jobs} initialQuote={quote} />
    </section>
  );
}
