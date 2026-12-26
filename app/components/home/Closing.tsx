import { ArrowRight } from "lucide-react";
import { TrialLink } from "./CTA";
import styles from "./Closing.module.css";

export function Closing() {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <div className={styles.inner}>
        <div>
          <h2 id="closing-title">Commencez sur le chantier.</h2>
        </div>
        <div className={styles.actions}>
          <TrialLink source="closing-trial" primary />
          <a href="#tarifs">Voir les offres<ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
