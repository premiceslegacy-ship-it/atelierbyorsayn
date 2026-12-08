import { useContext } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRICING_TIERS, SETUP_PRICE, TRIAL_DAYS, buildPricingSignupUrl, type TradeSimulatorProfile } from "../data/site";
import { OpenLeadModalContext } from "../lib/leadModal";
import { ConversionLink } from "./ConversionLink";
import { AiCostSimulator } from "./AiCostSimulator";
import styles from "./Marketing.module.css";

type PricingProps = {
  sourceSuffix?: string;
  note?: string;
  simulatorProfile?: TradeSimulatorProfile;
};

export function Pricing({ sourceSuffix, note, simulatorProfile }: PricingProps) {
  const openLeadModal = useContext(OpenLeadModalContext);
  const source = sourceSuffix ? `pricing-${sourceSuffix}` : "pricing";
  return <>
    <section id="tarifs" className={styles.pricing} aria-labelledby="pricing-title">
      <div className={styles.centerIntro}><h2 id="pricing-title">Deux façons de démarrer.</h2><p>Au choix, selon votre besoin d’accompagnement.</p></div>
      <div className={styles.offers}>
        <article className={styles.setup}>
          <div>
            <h3>Clé en main</h3>
            <p className={styles.price}>{SETUP_PRICE.toLocaleString("fr-FR")} € <span>HT</span></p>
            <p className={styles.pricePeriod}>Une seule fois.</p>
            <ul>{["Configuration adaptée à votre métier", "Reprise de votre catalogue", "Prise en main en direct", "14 jours de support prioritaire"].map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
          </div>
          <div>
            <p className={styles.conditions}>Aucun abonnement Atelier obligatoire ensuite. IA facturée à l’usage. Voix en direct non incluse.</p>
            <button type="button" className={styles.primary} onClick={() => openLeadModal(`${source}-done-for-you`)}>Demander une démo <ArrowRight aria-hidden="true" /></button>
          </div>
        </article>
        <div className={styles.selfServe}>
          <div className={styles.selfServeHeading}><h3>En autonomie</h3><p>Sans frais de mise en place.</p></div>
          {PRICING_TIERS.map((tier) => <article className={styles.subscription} key={tier.id}>
            <div className={styles.subscriptionTitle}><h4>{tier.name}</h4><p><strong>{tier.price} €</strong> HT/mois</p></div>
            <ul className={styles.quota}>{tier.quotas.map((quota) => <li key={quota}>{quota}</li>)}</ul>
            <p className={styles.conditions}>{tier.trial ? `${TRIAL_DAYS} jours offerts sans carte, après vérification de votre email et des informations de l’entreprise (dont SIRET).` : "Pas d’essai gratuit. Paiement après la création de votre compte."}</p>
            <ConversionLink className={styles.planLink} href={buildPricingSignupUrl(tier.id)} source={`${source}-signup`} tier={tier.id} preserveUtm>{tier.trial ? "Essayer Pro" : "Choisir Expert"}<ArrowRight aria-hidden="true" /></ConversionLink>
          </article>)}
        </div>
      </div>
      {note && <p className={styles.conditions}>{note}</p>}
      <a className={styles.planLink} href="#simulateur-ia">Comparer les coûts estimés <ArrowRight aria-hidden="true" /></a>
    </section>
    <section id="simulateur-ia" className={styles.comparison} aria-labelledby="comparison-title">
      <h2 id="comparison-title">Comparez sur votre durée.</h2>
      <AiCostSimulator onOpenLeadModal={openLeadModal} source={`${source}-simulator`} profile={simulatorProfile} />
    </section>
  </>;
}
