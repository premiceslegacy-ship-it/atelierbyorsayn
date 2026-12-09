import { useContext, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  MARKET_SUBSCRIPTIONS, PRICING_TIERS, SETUP_AI_MONTHLY, SETUP_PRICE, SETUP_PRICE_BEFORE, TRIAL_DAYS,
  buildPricingSignupUrl, type TradeSimulatorProfile,
} from "../data/site";
import { OpenLeadModalContext } from "../lib/leadModal";
import { ConversionLink } from "./ConversionLink";
import styles from "./Pricing.module.css";

type PricingProps = {
  sourceSuffix?: string;
  note?: string;
  /** Conservé pour les pages métier ; la comparaison ne s'en sert plus. */
  simulatorProfile?: TradeSimulatorProfile;
  /** Numéro de la note de source des prix du marché, dans le pied de page. */
  sourceNote?: number;
};

const EUR = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const SETUP_INCLUDES = [
  "On reprend votre catalogue et vos anciens devis",
  "On règle Atelier sur votre métier, avec vous",
  "Prise en main en direct, pas une vidéo",
  "14 jours de support prioritaire",
];
const TIER_LINES: Record<string, { who: string; lines: string[] }> = {
  pro: { who: "Pour l’artisan qui fait ses devis lui-même.", lines: ["120 demandes à Sarah par mois", "60 devis analysés par mois", "1 h de conversation à la voix avec Sarah"] },
  expert: { who: "Pour l’équipe qui chiffre tous les jours.", lines: ["Sarah sans limite de demandes", "5 h de conversation à la voix avec Sarah", "Imports de catalogue illimités"] },
};

export function Pricing({ sourceSuffix, note, sourceNote }: PricingProps) {
  const openLeadModal = useContext(OpenLeadModalContext);
  const source = sourceSuffix ? `pricing-${sourceSuffix}` : "pricing";
  const fiveYearGap = Math.max(...MARKET_SUBSCRIPTIONS.map((item) => item.monthly)) * 60 - (SETUP_PRICE + SETUP_AI_MONTHLY * 60);
  return (
    <section id="tarifs" className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.intro}>
        <h2 id="pricing-title">Payez une fois.<br />Gardez Atelier.</h2>
        <p>Ou commencez seul, au mois, avec {TRIAL_DAYS} jours offerts.</p>
      </div>

      <div className={styles.offers}>
        <article className={styles.setup} aria-labelledby="setup-title">
          <div>
            <p className={styles.kicker} id="setup-title">Atelier clé en main</p>
            <h3>Zéro abonnement.<br />Un seul paiement.</h3>
            <p className={styles.price}>
              <del><span className="sr-only">Ancien prix : </span>{EUR.format(SETUP_PRICE_BEFORE)} €</del>
              <span><strong>{EUR.format(SETUP_PRICE)} €</strong> HT, une fois</span>
            </p>
            <p className={styles.gain}>Jusqu’à <strong>{EUR.format(fiveYearGap)} €</strong> gardés sur 5 ans, face à un logiciel BTP payé au mois.</p>
          </div>
          <ul className={styles.includes}>{SETUP_INCLUDES.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
          <div className={styles.setupFoot}>
            <button type="button" className={styles.primary} onClick={() => openLeadModal(`${source}-done-for-you`)}>Choisir le clé en main <ArrowRight aria-hidden="true" /></button>
            <p>Ensuite, vous ne payez que l’IA utilisée : autour de {SETUP_AI_MONTHLY} € par mois.</p>
          </div>
        </article>

        <div className={styles.tiers}>
          {PRICING_TIERS.map((tier) => {
            const copy = TIER_LINES[tier.id];
            return (
              <article key={tier.id} className={styles.tier} aria-labelledby={`tier-${tier.id}`}>
                <div className={styles.tierHead}>
                  <h3 id={`tier-${tier.id}`}>{tier.name}</h3>
                  <p><strong>{tier.price} €</strong> HT / mois</p>
                </div>
                <p className={styles.who}>{copy.who}</p>
                <ul>{copy.lines.map((line) => <li key={line}>{line}</li>)}</ul>
                <ConversionLink className={tier.trial ? styles.secondary : styles.link} href={buildPricingSignupUrl(tier.id)} source={`${source}-signup`} tier={tier.id} preserveUtm>
                  {tier.trial ? `Essayer ${TRIAL_DAYS} jours, sans carte` : "Choisir Expert"}<ArrowRight aria-hidden="true" />
                </ConversionLink>
              </article>
            );
          })}
        </div>
      </div>
      {note && <p className={styles.note}>{note}</p>}
      <CostComparison sourceNote={sourceNote} />
    </section>
  );
}

const YEARS = [2, 3, 5] as const;

/** Coût cumulé HT de chaque option sur la durée choisie, abonnements publics du marché compris. */
export function CostComparison({ sourceNote }: { sourceNote?: number }) {
  const [years, setYears] = useState<(typeof YEARS)[number]>(5);
  const months = years * 12;
  const rows = [
    { name: "Atelier clé en main", detail: `${EUR.format(SETUP_PRICE)} € une fois + IA à l’usage`, total: SETUP_PRICE + SETUP_AI_MONTHLY * months, ours: true },
    ...MARKET_SUBSCRIPTIONS.map((item) => ({ name: `${item.name} ${item.plan}`, detail: `${item.monthly} € / mois`, total: item.monthly * months, ours: false })),
    { name: `Atelier ${PRICING_TIERS[0].name}`, detail: `${PRICING_TIERS[0].price} € / mois`, total: PRICING_TIERS[0].price * months, ours: false },
  ].sort((a, b) => b.total - a.total);
  const max = rows[0].total;
  const setup = rows.find((row) => row.ours)!;
  const priciest = rows.find((row) => !row.ours)!;
  const gap = priciest.total - setup.total;
  return (
    <div className={styles.compare} role="region" aria-label="Coût cumulé des logiciels BTP">
      <div className={styles.compareHead}>
        <div>
          <h3>Ce que vous aurez payé dans {years} ans{sourceNote ? <sup><a href={`#note-${sourceNote}`} aria-label={`Source ${sourceNote}`}>{sourceNote}</a></sup> : null}</h3>
          <p role="status" aria-live="polite">{gap > 0 ? <>Avec le clé en main, <strong>{EUR.format(gap)} € de moins</strong> qu’avec {priciest.name}.</> : <>Sur {years} ans, l’abonnement reste le plus léger.</>}</p>
        </div>
        <div className={styles.years} role="group" aria-label="Durée">
          {YEARS.map((value) => <button key={value} type="button" aria-pressed={years === value} onClick={() => setYears(value)}>{value} ans</button>)}
        </div>
      </div>
      <ol className={styles.bars}>
        {rows.map((row) => (
          <li key={row.name} className={row.ours ? styles.ours : undefined}>
            <span className={styles.barLabel}><b>{row.name}</b><small>{row.detail}</small></span>
            <span className={styles.track} aria-hidden="true"><i style={{ width: `${(row.total / max) * 100}%` }} /></span>
            <strong>{EUR.format(row.total)} €</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}
