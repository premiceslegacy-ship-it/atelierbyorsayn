import { useContext, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import {
  APP_URL, MARKET_SUBSCRIPTIONS, PRICING_TIERS, SETUP_PRICE, SETUP_PRICE_BEFORE, TRIAL_DAYS, TRIAL_LIMITS,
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
const PER_DAY = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const HOURLY_MARGIN = 50;

function MonthlyReturn({ price }: { price: number }) {
  const minutes = Math.ceil(price * 60 / HOURLY_MARGIN);
  return (
    <p className={styles.payback}>
      À {HOURLY_MARGIN} € de marge par heure, il suffit de facturer <strong>{Math.floor(minutes / 60)} h {String(minutes % 60).padStart(2, "0")}</strong> de plus pour couvrir le mois.
    </p>
  );
}

/** Une clé en laiton et son porte-clés Atelier, éclairés depuis le haut gauche. */
function AtelierKey() {
  return (
    <svg className={styles.key} viewBox="0 0 560 230" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cle-laiton" x2=".95" y2=".5">
          <stop stopColor="#b15b06" /><stop offset=".09" stopColor="#ffba40" />
          <stop offset=".23" stopColor="#ffe7a5" /><stop offset=".34" stopColor="#ffbf4a" />
          <stop offset=".53" stopColor="#d7780a" /><stop offset=".78" stopColor="#ffce69" />
          <stop offset="1" stopColor="#e6871b" />
        </linearGradient>
        <linearGradient id="cle-tranche" x2=".2" y2="1">
          <stop stopColor="#fff5c3" /><stop offset=".48" stopColor="#ffc764" />
          <stop offset=".81" stopColor="#994306" /><stop offset="1" stopColor="#f4a528" />
        </linearGradient>
        <linearGradient id="cle-acier" x2=".94" y2=".35">
          <stop stopColor="#726659" /><stop offset=".08" stopColor="#fff" />
          <stop offset=".24" stopColor="#a99b8c" /><stop offset=".42" stopColor="#4a413b" />
          <stop offset=".56" stopColor="#fff" /><stop offset=".73" stopColor="#736552" />
          <stop offset=".93" stopColor="#fffceb" /><stop offset="1" stopColor="#8e7c68" />
        </linearGradient>
        <linearGradient id="cle-cuir" x2=".5" y2="1">
          <stop stopColor="#645449" /><stop offset=".4" stopColor="#392f29" /><stop offset="1" stopColor="#201a17" />
        </linearGradient>
        <path id="cle-profil" d="M253 36 Q239 36 234 49 L223 80 Q218 93 223 106 L234 137 Q239 150 253 150 H313 Q324 150 330 141 L347 117 H378 L386 108 L395 117 H423 L438 99 L451 111 L463 102 L478 117 H507 L533 91 L511 69 H347 L330 45 Q324 36 313 36 Z" />
        <rect id="cle-etui" width="182" height="86" y="50" rx="26" />
      </defs>
      <g transform="translate(14 0)">
        <circle cx="208" cy="93" r="44" stroke="url(#cle-acier)" strokeWidth="9" fill="none" />
        <g transform="rotate(-26 164 93)">
          <use href="#cle-etui" y="5" fill="#100c0a" stroke="#6b4930" strokeWidth="2" />
          <use href="#cle-etui" fill="url(#cle-cuir)" stroke="url(#cle-acier)" strokeWidth="2" />
          <rect x="7" y="57" width="168" height="72" rx="20" fill="none" stroke="#ccae8d" strokeOpacity=".6" strokeDasharray="4 4" strokeLinecap="round" />
          <image href="/logo-atelier-blanc.png" x="23" y="86" width="112" height="14" />
          <circle cx="164" cy="93" r="10" fill="#0c0907" stroke="url(#cle-acier)" strokeWidth="4" />
        </g>
        <g transform="rotate(16 252 93)">
          <use href="#cle-profil" y="7" fill="#864006" stroke="url(#cle-tranche)" strokeWidth="3" />
          <use href="#cle-profil" fill="url(#cle-laiton)" stroke="url(#cle-tranche)" strokeWidth="3" />
          <path d="M357 77 H505 L515 87 H357 Z" fill="#a5530c" />
          <path d="M357 83 H511 L515 87 H357 Z" fill="#ffdf94" />
          <path d="M349 72 V114 M355 72 V114" stroke="#8c430e" strokeWidth="2" />
          <path d="M350 72 V114 M356 72 V114" stroke="#ffda81" />
          <circle cx="252" cy="93" r="12" fill="#100b07" stroke="url(#cle-tranche)" strokeWidth="4" />
          <image href="/logo-atelier-mark-blanc.svg" x="271" y="77" width="54" height="36" opacity=".8" />
          <image href="/logo-atelier-mark-blanc.svg" x="271" y="75" width="54" height="36" style={{ filter: "brightness(.35) sepia(1)" }} />
        </g>
        <path d="M164 93 A44 44 0 0 1 252 93" fill="none" stroke="url(#cle-acier)" strokeWidth="9" strokeLinecap="round" />
        <path d="M162 92 A46 46 0 0 1 254 92" fill="none" stroke="#fff9ef" strokeOpacity=".7" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function Pricing({ sourceSuffix, note, sourceNote, showSetupSteps = false }: PricingProps) {
  const source = sourceSuffix ? `pricing-${sourceSuffix}` : "pricing";
  const openLeadModal = useContext(OpenLeadModalContext);
  const setupSource = `${source}-done-for-you`;
  const setupLabel = <>Choisir cette offre <ArrowRight aria-hidden="true" /></>;
  return (
    <section id="tarifs" className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.intro}>
        <h2 id="pricing-title">Payez une fois. <span>Ou au mois.</span></h2>
      </div>
      {showSetupSteps && (
        <ol className={styles.setupSteps} aria-label="Mise en place de l’offre clé en main">
          <li><span>01</span><strong>Vos tarifs dans Atelier</strong></li>
          <li><span>02</span><strong>Un réglage adapté à votre métier</strong></li>
          <li><span>03</span><strong>Votre premier devis à relire</strong></li>
        </ol>
      )}

      <div className={styles.offers}>
        <article className={styles.setup} aria-labelledby="setup-title" data-utile="cout">
          <AtelierKey />
          <div className={styles.setupCopy}>
            <h3 id="setup-title">Atelier clé en main</h3>
            <p>Vos tarifs en place. Votre premier devis avec nous.</p>
          </div>
          <div className={styles.setupCost}>
            <p className={styles.price}>
              <del><span className="sr-only" data-lire>Ancien prix : </span>{EUR.format(SETUP_PRICE_BEFORE)} €</del>
              <span><strong>{EUR.format(SETUP_PRICE)} €</strong> <span className={styles.priceUnit}>HT, une fois</span></span>
            </p>
            <p>Sans abonnement, pour toute la durée de vie d’Atelier.</p>
            <details className={styles.usage}>
              <summary>IA à l’usage, en plus <Plus aria-hidden="true" /></summary>
              <p>Vous payez directement OpenRouter. En septembre 2026, 29 opérations ont coûté <strong>0,78 €</strong>. Le montant dépend du modèle et de votre usage.</p>
              <p>30 jours d’accompagnement, dont 14 avec assistance prioritaire.</p>
            </details>
          </div>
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
          </div>
        </article>

        <div className={styles.tiers}>
          {PRICING_TIERS.map((tier) => (
            <article key={tier.id} className={styles.tier} aria-labelledby={`tier-${tier.id}`} data-utile="cout">
              <div className={styles.tierHead}>
                <h3 id={`tier-${tier.id}`}>{tier.name}</h3>
                <p><strong>{tier.price} €</strong> HT / mois</p>
              </div>
              <p className={styles.who}>{tier.audience}</p>
              <p className={styles.daily}><strong>{PER_DAY.format(tier.price / 30)} € HT par jour</strong> sur 30 jours</p>
              <details className={`${styles.usage} ${styles.plan}`}>
                <summary>Quand {tier.name} est-il amorti ? <Plus aria-hidden="true" /></summary>
                <MonthlyReturn price={tier.price} />
                <ul>{tier.quotas.map((line) => <li key={line}>{line}</li>)}</ul>
                {tier.trial && <p>Essai sous conditions : {TRIAL_LIMITS}. Aucun prélèvement automatique.</p>}
              </details>
              <ConversionLink className={styles.secondary} href={buildPricingSignupUrl(tier.id)} source={`${source}-signup`} tier={tier.id} preserveUtm>
                {tier.trial ? `Essayer ${TRIAL_DAYS} jours, sans carte` : "Choisir Expert"}<ArrowRight aria-hidden="true" />
              </ConversionLink>
            </article>
          ))}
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
          <h3>Coût HT du logiciel sur {years} ans{sourceNote ? <sup><a href={`#note-${sourceNote}`} aria-label={`Source ${sourceNote}`}>{sourceNote}</a></sup> : null}</h3>
          <p role="status" aria-live="polite">{gap > 0 ? <>Avec l’offre clé en main, <strong>{EUR.format(gap)} € de moins</strong> qu’avec {priciest.name}, hors IA.</> : <>Sur {years} ans, l’abonnement reste le plus léger.</>}</p>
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
