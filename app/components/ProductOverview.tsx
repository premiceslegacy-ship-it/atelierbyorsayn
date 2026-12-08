import { AllocationScene, HoursScene, PlanningScene, QuoteScene, SarahScene } from "./AppVignettes";
import styles from "./Marketing.module.css";

const FEATURES = [
  { Scene: QuoteScene, title: "Vos prix font le devis.", copy: "Votre catalogue, vos lignes et le PDF à envoyer." },
  { Scene: HoursScene, title: "Chaque heure a son chantier.", copy: "Les heures de chacun se retrouvent dans le coût du chantier." },
  { Scene: PlanningScene, title: "L’équipe sait où aller.", copy: "Interventions, chantiers et personnes réunis dans le planning." },
  { Scene: SarahScene, title: "Demandez à Sarah de préparer.", copy: "Devis, relance ou point chantier. Vous relisez avant d’envoyer." },
  { Scene: AllocationScene, title: "Une facture couvre deux chantiers.", copy: "Répartissez ses lignes et gardez le lien vers l’original." },
];

export function ProductOverview() {
  return <section id="produit" className={styles.productBand} aria-labelledby="product-title"><div className={styles.product}>
    <div className={styles.sectionIntro}><h2 id="product-title">Tout le chantier<br />sous la main.</h2></div>
    <div className={styles.bento}>{FEATURES.map(({ Scene, title, copy }, index) => <article className={`${styles.productCard}${index > 2 ? ` ${styles.wideCard}` : ""}`} key={title}>
      <Scene />
      <div className={styles.cardCopy}><h3>{title}</h3><p>{copy}</p></div>
    </article>)}</div>
    <p className={styles.exampleNote}>Exemples illustrés. Montants HT.</p>
  </div></section>;
}
