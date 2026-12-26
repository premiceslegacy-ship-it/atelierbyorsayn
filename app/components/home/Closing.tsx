import { ArrowRight } from "lucide-react";
import { TrialLink } from "./CTA";
import { Sky } from "./Sky";
import styles from "./Closing.module.css";

export function Closing() {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <div className={styles.card}>
        <Sky horizon={0.22} className={styles.sky} />
        <h2 id="closing-title">Ce soir, le devis est déjà parti.</h2>
        <div className={styles.actions}>
          <TrialLink source="closing-trial" primary />
          <a href="#tarifs">Voir les offres<ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
