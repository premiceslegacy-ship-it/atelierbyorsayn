import { useId, useState } from "react";
import { ArrowRight, Coins } from "lucide-react";
import { SETUP_PRICE, PRICING_TIERS, type TradeSimulatorProfile } from "../data/site";
import styles from "./AiCostSimulator.module.css";

type AiCostSimulatorProps = {
  onOpenLeadModal: (source: string) => void;
  source: string;
  profile?: TradeSimulatorProfile;
};

const EUR = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const DEFAULT_MATERIALS = [
  { price: 900, label: "une découpeuse de chantier" },
  { price: 300, label: "une perceuse-visseuse" },
  { price: 150, label: "un plein d’utilitaire" },
];

export function AiCostSimulator({ onOpenLeadModal, source, profile }: AiCostSimulatorProps) {
  const [years, setYears] = useState(2);
  const [tierId, setTierId] = useState("pro");
  const [monthlyAi, setMonthlyAi] = useState(5);
  const id = useId();
  const tier = PRICING_TIERS.find((item) => item.id === tierId)!;
  const subscription = tier.price * years * 12;
  const setup = SETUP_PRICE + monthlyAi * years * 12;
  const difference = subscription - setup;
  const monthlyDifference = tier.price - monthlyAi;
  // Strictly less expensive, including an exact break-even month.
  const firstCheaperMonth = monthlyDifference > 0 ? Math.floor(SETUP_PRICE / monthlyDifference) + 1 : null;
  const highest = Math.max(subscription, setup);
  const material = (profile?.materialEquivalents ?? DEFAULT_MATERIALS)
    .filter((entry) => entry.price <= Math.abs(difference))
    .reduce<(typeof DEFAULT_MATERIALS)[number] | null>((best, entry) => !best || entry.price > best.price ? entry : best, null);

  return (
    <div className={styles.comparator} role="region" aria-label="Comparateur indicatif de coûts">
      <div className={styles.controls}>
        <div className={styles.toggle} role="group" aria-label="Durée de comparaison">
          {[2, 3, 5].map((value) => <button key={value} type="button" aria-pressed={years === value} onClick={() => setYears(value)}>{value} ans</button>)}
        </div>
        <div className={styles.toggle} role="group" aria-label="Abonnement à comparer">
          {PRICING_TIERS.map((item) => <button type="button" key={item.id} aria-pressed={tierId === item.id} onClick={() => setTierId(item.id)}>{item.name}</button>)}
        </div>
      </div>
      <div className={styles.calculation}>
        <div className={styles.bars}>
          <div className={styles.costHeading}><span>Abonnement {tier.name}</span><strong>{EUR.format(subscription)} €</strong></div>
          <div className={styles.track}><i style={{ width: `${subscription / highest * 100}%` }} /></div>
          <div className={styles.costHeading}><span>Clé en main + budget IA</span><strong>{EUR.format(setup)} €</strong></div>
          <div className={`${styles.track} ${styles.setupTrack}`}><i style={{ width: `${setup / highest * 100}%` }} /></div>
          <label className={styles.budget} htmlFor={`${id}-budget`}><span>Votre budget IA estimé</span><strong>{monthlyAi} € / mois</strong></label>
          <input id={`${id}-budget`} type="range" min="0" max="200" step="1" value={monthlyAi} aria-valuetext={`${monthlyAi} euros par mois`} onChange={(event) => setMonthlyAi(Number(event.target.value))} />
        </div>
        <div className={styles.result}>
          <div className={styles.resultSummary} role="status" aria-live="polite" aria-atomic="true">
          <span>{difference === 0 ? "Coûts égaux" : `Écart en faveur ${difference > 0 ? "du clé en main" : `de l’abonnement ${tier.name}`}`}</span>
          <strong>{EUR.format(Math.abs(difference))} €</strong>
          <small>HT sur {years} ans, selon votre budget</small>
          {firstCheaperMonth ? <p>Le clé en main devient moins cher au {firstCheaperMonth}<sup>e</sup> mois{firstCheaperMonth > years * 12 ? ", au-delà de la durée choisie" : ""}.</p> : <p>À ce budget, l’abonnement reste moins cher.</p>}
          </div>
          {material && <div className={styles.material}><Coins aria-hidden="true" /><span>Repère matériel : {material.label}, environ {EUR.format(material.price)} €.</span></div>}
        </div>
      </div>
      <p className={styles.offerDifference}>Estimation HT. Hors voix en direct, hébergement, domaine, maintenance et plateforme agréée éventuels. Écart non garanti.</p>
      <div className={styles.footer}>
        <details>
          <summary>Hypothèses et différences entre les offres</summary>
          <p>Calcul HT : {tier.price} € × {years * 12} mois pour {tier.name}, contre {EUR.format(SETUP_PRICE)} € + {monthlyAi} € × {years * 12} mois pour le clé en main. Le budget IA est votre hypothèse, pas un tarif facturé ni un devis.</p>
          <p>Les offres ne sont pas identiques. La voix en direct n’est pas incluse dans le clé en main. Hébergement, domaine, maintenance et plateforme agréée éventuels sont exclus. Les repères de matériel sont indicatifs. L’écart calculé n’est pas une économie garantie.</p>
        </details>
        <button type="button" onClick={() => onOpenLeadModal(source)}>Parler de mon cas <ArrowRight aria-hidden="true" /></button>
      </div>
    </div>
  );
}
