import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { TrialLink } from "./CTA";
import { Sky } from "./Sky";
import styles from "./Hero.module.css";

const HOME_TITLE = <>Le devis part avant que <em>vous quittiez le chantier.</em></>;
const HOME_TEXT = "L’application des artisans du BTP : dictez le chantier, le devis se chiffre avec vos prix.";

/** La nuit du chantier qui tourne à l'aube : la promesse, le geste, puis un seul visuel. */
export function Hero({ title = HOME_TITLE, text = HOME_TEXT, titleId = "home-title", children }: {
  title?: ReactNode;
  text?: string;
  titleId?: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.hero} aria-labelledby={titleId}>
      <Sky horizon={0.66} className={styles.sky} />
      <div className={styles.copy}>
        <h1 id={titleId}>{title}</h1>
        <p data-utile="suite">{text}</p>
        <div className={styles.actions}>
          <TrialLink source="hero-trial" primary night />
          <a href="#tarifs">Voir l’offre clé en main<ChevronRight aria-hidden="true" /></a>
        </div>
      </div>
      {children}
    </section>
  );
}
