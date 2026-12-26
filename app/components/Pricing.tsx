import { useContext, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import {
  APP_URL, MARKET_SUBSCRIPTIONS, PRICING_TIERS, SETUP_PRICE, SETUP_PRICE_BEFORE, TRIAL_DAYS,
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
  /** Affiche le parcours d’installation dans la section tarifaire. */
  showSetupSteps?: boolean;
};

const EUR = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const SETUP_INCLUDES = [
  "Reprise de vos clients, devis et tarifs",
  "Vous vérifiez chaque fiche avant l’ajout",
  "30 jours d’aide, dont 14 en priorité",
];
const TIER_LINES: Record<string, { who: string; lines: string[] }> = {
  pro: { who: "Pour l’artisan en solo.", lines: ["120 demandes à Sarah par mois", "60 devis analysés par mois", "1 h de conversation à la voix avec Sarah"] },
  expert: { who: "Pour les équipes qui chiffrent.", lines: ["Sarah sans limite de demandes", "5 h de conversation à la voix avec Sarah", "Imports de catalogue illimités"] },
};

export function Pricing({ sourceSuffix, note, sourceNote, showSetupSteps = false }: PricingProps) {
  const source = sourceSuffix ? `pricing-${sourceSuffix}` : "pricing";
  const openLeadModal = useContext(OpenLeadModalContext);
  const setupSource = `${source}-done-for-you`;
  const setupLabel = <>Choisir cette offre <ArrowRight aria-hidden="true" /></>;
  const fiveYearGap = Math.max(...MARKET_SUBSCRIPTIONS.map((item) => item.monthly)) * 60 - SETUP_PRICE;
  return (
    <section id="tarifs" className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.intro}>
        <h2 id="pricing-title">Payez une fois.<br />Gardez Atelier.</h2>
        <p>Ou commencez seul, au mois, avec {TRIAL_DAYS} jours offerts.</p>
      </div>
      {showSetupSteps && (
        <ol className={styles.setupSteps} aria-label="Mise en place du clé en main">
          <li><span>01</span><strong>On reprend vos prix</strong></li>
          <li><span>02</span><strong>On règle Atelier avec vous</strong></li>
          <li><span>03</span><strong>Vous relisez le premier devis</strong></li>
        </ol>
      )}

      <div className={styles.offers}>
        <article className={styles.setup} aria-labelledby="setup-title" data-utile="cout">
          <div>
            <p className={styles.kicker} id="setup-title">Atelier clé en main</p>
            <h3>Gardez vos prix et votre façon de travailler.</h3>
            <p className={styles.price}>
              <del><span className="sr-only" data-lire>Ancien prix : </span>{EUR.format(SETUP_PRICE_BEFORE)} €</del>
              <span><strong>{EUR.format(SETUP_PRICE)} €</strong> HT, une fois</span>
            </p>
            <p className={styles.gain}><strong>{EUR.format(fiveYearGap)} € de moins</strong> sur 5 ans qu’avec EBP Bâtiment Pro, hors IA.</p>
          </div>
          <ul className={styles.includes}>{SETUP_INCLUDES.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className={styles.setupFoot}>
            {(import.meta.env.VITE_SETUP_CHECKOUT_ENABLED ?? "true") === "true" ? (
              <ConversionLink href={`${APP_URL}/cle-en-main/commande`} className={styles.primary} source={setupSource} tier="setup" preserveUtm>
                {setupLabel}
              </ConversionLink>
            ) : (
              <button type="button" className={styles.primary} onClick={() => openLeadModal(setupSource)}>
                {setupLabel}
              </button>
            )}
            <details className={styles.aiExample}>
              <summary><span>Exemple sur un mois : <strong>0,78 € d’IA</strong></span><Plus aria-hidden="true" /></summary>
              <p>Dans cet exemple de septembre 2026, les 29 opérations incluent 20 traitements par Sarah, 3 dictées et 2 analyses de devis.</p>
              <p>Cela représente environ 0,85 $ (1 $ = 0,92 €). Le coût varie selon votre utilisation et le modèle choisi.</p>
            </details>
          </div>
        </article>

        <div className={styles.tiers}>
          {PRICING_TIERS.map((tier) => {
            const copy = TIER_LINES[tier.id];
            return (
              <article key={tier.id} className={styles.tier} aria-labelledby={`tier-${tier.id}`} data-utile="cout">
                <div className={styles.tierHead}>
                  <h3 id={`tier-${tier.id}`}>{tier.name}</h3>
                  <p><strong>{tier.price} €</strong> HT / mois</p>
                </div>
                <p className={styles.who}>{copy.who}</p>
                <ul>{copy.lines.map((line) => <li key={line}>{line}</li>)}</ul>
                <ConversionLink className={styles.secondary} href={buildPricingSignupUrl(tier.id)} source={`${source}-signup`} tier={tier.id} preserveUtm>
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
    { name: "Atelier clé en main", detail: "Paiement unique, hors IA", total: SETUP_PRICE, ours: true },
    ...MARKET_SUBSCRIPTIONS.map((item) => ({ name: `${item.name} ${item.plan}`, detail: `${item.monthly} € / mois`, total: item.monthly * months, ours: false })),
    { name: `Atelier ${PRICING_TIERS[0].name}`, detail: `${PRICING_TIERS[0].price} € / mois`, total: PRICING_TIERS[0].price * months, ours: false },
  ].sort((a, b) => b.total - a.total);
  const max = rows[0].total;
  const setup = rows.find((row) => row.ours)!;
  const priciest = rows.find((row) => !row.ours)!;
  const gap = priciest.total - setup.total;
  return (
    <div className={styles.compare} role="region" aria-label="Coût cumulé des logiciels BTP" data-utile="cout">
      <div className={styles.compareHead}>
        <div>
          <h3>Prix du logiciel sur {years} ans{sourceNote ? <sup><a href={`#note-${sourceNote}`} aria-label={`Source ${sourceNote}`}>{sourceNote}</a></sup> : null}</h3>
          <p role="status" aria-live="polite">{gap > 0 ? <>Avec le clé en main, <strong>{EUR.format(gap)} € de moins</strong> qu’avec {priciest.name}, hors IA.</> : <>Sur {years} ans, l’abonnement reste le plus léger.</>}</p>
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
