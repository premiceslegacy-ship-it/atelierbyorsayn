import { ChevronRight } from "lucide-react";
import { TrialLink } from "./CTA";
import { useDepth } from "./useDepth";
import styles from "./Closing.module.css";

export function Closing() {
  const depth = useDepth<HTMLDivElement>();
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <div ref={depth} className={styles.card}>
        <img className={styles.street} src="/images/home/rue-1920.webp" srcSet="/images/home/rue-960.webp 960w, /images/home/rue-1920.webp 1920w" sizes="(max-width: 760px) 160vw, (max-width: 1344px) 100vw, 1200px" width="1920" height="1080" loading="lazy" decoding="async"
          alt="Une rue le soir : les fenêtres s’allument et l’enseigne Atelier brille sur le toit." />
        <div className={styles.copy}>
          <h2 id="closing-title">Ce soir, <span>le devis est déjà parti.</span></h2>
          <div className={styles.actions}>
            <TrialLink source="closing-trial" primary night />
            <a href="#tarifs">Voir les offres<ChevronRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
