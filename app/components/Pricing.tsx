import { useContext, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRICING_TIERS, SETUP_PRICE, TRIAL_DAYS, buildPricingSignupUrl, type TradeSimulatorProfile } from "../data/site";
import { OpenLeadModalContext } from "../lib/leadModal";
import { ConversionLink } from "./ConversionLink";
import { AiCostSimulator } from "./AiCostSimulator";

type PricingProps = {
  /** Suffixe ajouté au source de tracking pour distinguer l'origine (ex: slug du métier). */
  sourceSuffix?: string;
  /** Précision métier affichée sous les formules (ex: module prix matières métal). Absent = rien d'affiché. */
  note?: string;
  /** Titre + sous-texte du bloc "On s'occupe de tout", personnalisés dans le langage du métier. Absent = texte générique (page d'accueil). */
  setupOffer?: { headline: string; subline: string };
  /** Repères de coûts et d'outillage propres au métier affiché dans le simulateur. */
  simulatorProfile?: TradeSimulatorProfile;
};

const DEFAULT_SETUP_OFFER = {
  headline: "Un démarrage guidé, adapté à votre entreprise.",
  subline: "Configuration métier, reprise du catalogue, prise en main guidée et accès prioritaire au support pendant 14 jours. Puis accès sans abonnement mensuel.",
};

const SETUP_PROCESS = [
  {
    title: "On configure votre catalogue et vos prix",
    copy: "Après réception de vos références, nous configurons les prestations, les prix et les taux de TVA. Vous vérifiez le catalogue avant de l'utiliser.",
  },
  {
    title: "On reprend ce que vous avez déjà",
    copy: "Nous identifions les fichiers à reprendre. Le périmètre et les informations à vérifier sont convenus avant l'import.",
  },
  {
    title: "Vous prenez la main, en direct",
    copy: "Un appel avec Samuel, votre catalogue sous les yeux. Vous préparez un premier devis et vérifiez les repères utiles pour votre quotidien.",
  },
  {
    title: "14 jours de support prioritaire",
    copy: "Une question, un blocage, un réglage à revoir ? Réponse directe de Samuel, en priorité, pendant les deux premières semaines. Ensuite, votre accès reste actif sans abonnement.",
  },
];

/** Chiffres tracés au trait, dans l'esprit croquis des icônes maison — pas de badge, pas de forme pleine. */
function StepDigit({ n }: { n: 1 | 2 | 3 | 4 }) {
  const paths: Record<1 | 2 | 3 | 4, string> = {
    1: "M11 8 L17 4 V28 M11 28 H23",
    2: "M9 10 C9 5.5 13 3 17 3 C21.5 3 24.5 6 24.5 9.5 C24.5 15 17 17.5 9.5 28 H25",
    3: "M9.5 6 C11 3.8 14 2.7 17 3 C21 3.4 24 6 24 9.5 C24 12.5 21.5 14.3 18.5 14.8 C22 15.2 25 17.3 25 21.5 C25 25.8 21.5 28.7 17 28.7 C13 28.7 9.7 27 8.5 24",
    4: "M20 28 V3 L7 20.5 H27",
  };
  return (
    <svg className="setup-process__digit" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d={paths[n]} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pricing({ sourceSuffix, note, setupOffer = DEFAULT_SETUP_OFFER, simulatorProfile }: PricingProps) {
  const [showTrialTiers, setShowTrialTiers] = useState(false);
  const revealRef = useRef<HTMLDivElement>(null);
  const openLeadModal = useContext(OpenLeadModalContext);
  const source = sourceSuffix ? `pricing-${sourceSuffix}` : "pricing";
  // Le simulateur est rendu dans ce même bloc : une ancre locale évite de
  // recharger la page métier et de laisser ScrollRestoration revenir en haut.
  const simulatorHref = "#simulateur-ia";

  const setupSource = `${source}-done-for-you`;
  const simulatorSource = `${source}-simulator`;

  const revealTiers = () => {
    setShowTrialTiers(true);
    requestAnimationFrame(() => {
      revealRef.current?.focus({ preventScroll: true });
      revealRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
  };

  const backToSetupOffer = () => {
    setShowTrialTiers(false);
    requestAnimationFrame(() => {
      const section = document.getElementById("tarifs");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <section id="tarifs" className="section section--pricing" tabIndex={-1} aria-labelledby="pricing-heading">
      <div className="section-heading section-heading--center section-heading--light">
        <h2 id="pricing-heading">Choisissez votre façon<br />de commencer avec Atelier.</h2>
        <p>Configuration guidée ou inscription autonome : comparez les deux chemins.</p>
      </div>
      {showTrialTiers ? (
        <div className="pricing-reveal" ref={revealRef} tabIndex={-1}>
          <div className="pricing-reveal__heading"><h3>Pro offert pendant {TRIAL_DAYS} jours.</h3><p>Pour une entreprise éligible, après vérification de l'e-mail et saisie des informations de l'entreprise. Sans carte bancaire pour l'essai Pro et sans prélèvement automatique à la fin. Expert passe par Stripe après inscription.</p></div>
          <div className="pricing-carousel">
            <div className="pricing-carousel__viewport">
              <div className="pricing-carousel__track">
                {PRICING_TIERS.map((tier) => (
                  <div className="pricing-carousel__slide" key={tier.id}>
                    <ConversionLink
                      className={`pricing-card ${tier.featured ? "pricing-card--featured" : ""}`}
                      href={buildPricingSignupUrl(tier.id)}
                      source={source}
                      tier={tier.id}
                      preserveUtm
                    >
                      {tier.badge && <span className="pricing-badge">{tier.badge}</span>}
                      <div className="pricing-card__top">
                        <p>{tier.name}</p>
                        <div><strong>{tier.price} €</strong><span>HT / mois</span></div>
                        <p className="pricing-card__trial">{tier.trial ? `Pro offert ${TRIAL_DAYS} jours · aucune carte demandée` : "Checkout Stripe après l'onboarding · abonnement Expert"}</p>
                        <h3>{tier.promise}</h3>
                        <p>{tier.audience}</p>
                      </div>
                      <ul className="pricing-card__quota-list" aria-label={`Quotas mensuels ${tier.name}`}>
                        {tier.quotas.map((quota) => <li key={quota}>{quota}</li>)}
                      </ul>
                      <span className={`button ${tier.featured ? "button--primary" : "button--dark"}`}>{tier.trial ? `Essayer Pro gratuitement ${TRIAL_DAYS} jours` : "Choisir Expert"}<ArrowRight /></span>
                    </ConversionLink>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {note && <p className="pricing-note pricing-note--trade">{note}</p>}
          <button type="button" className="text-link pricing-reveal__back" onClick={backToSetupOffer}>
            Voir l'offre clé en main
          </button>
        </div>
      ) : (
        <div className="pricing-choice-grid" aria-label="Choisir un modèle tarifaire">
          <button type="button" className="pricing-choice" onClick={() => openLeadModal(setupSource)}>
            <span className="pricing-choice__label">On s'occupe de tout</span>
            <div className="pricing-choice__price"><strong>{SETUP_PRICE.toLocaleString("fr-FR")} €</strong><span>HT, une seule fois</span></div>
            <h3>{setupOffer.headline}</h3>
            <p>{setupOffer.subline}</p>
            <span className="pricing-choice__action">Parler de mon entreprise <ArrowRight /></span>
          </button>
          <button type="button" className="pricing-choice" onClick={revealTiers}>
            <span className="pricing-choice__label">Je démarre maintenant</span>
            <div className="pricing-choice__price"><strong>{TRIAL_DAYS} jours</strong><span>de Pro offerts, sans carte</span></div>
            <h3>Votre premier devis peut partir aujourd'hui.</h3>
            <p>Commencez sans frais de départ. Testez Pro gratuitement pendant {TRIAL_DAYS} jours, puis gardez Pro à {PRICING_TIERS[0].price} € ou passez à Expert à {PRICING_TIERS[1].price} € HT/mois via Stripe.</p>
            <span className="pricing-choice__action">Voir les deux formules <ArrowRight /></span>
          </button>
        </div>
      )}
      {!showTrialTiers && (
        <div className="pricing-simulator-link-wrap">
          <a href={simulatorHref} className="pricing-simulator-link">
            Comparer les coûts estimés
          </a>
        </div>
      )}
      {!showTrialTiers && (
        <div className="setup-process">
          <p className="setup-process__heading">Concrètement, comment ça se passe avec<br />« On s'occupe de tout »</p>
          <ol>
            {SETUP_PROCESS.map((step, index) => (
              <li key={step.title}>
                <StepDigit n={(index + 1) as 1 | 2 | 3 | 4} />
                <div className="setup-process__body">
                  <h4>{step.title}</h4>
                  <p>{step.copy}</p>
                </div>
                {index < SETUP_PROCESS.length - 1 && <span className="setup-process__connector" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      )}
      <div hidden={showTrialTiers} style={{ display: showTrialTiers ? "none" : "block" }}>
        <AiCostSimulator onOpenLeadModal={openLeadModal} source={simulatorSource} profile={simulatorProfile} />
      </div>
      <p className="pricing-note">Atelier peut générer un PDF et un XML Factur-X à partir des informations disponibles. La génération ne certifie pas la conformité de chaque facture ni sa transmission. Sans connexion à la plateforme agréée intégrée, le dépôt et la réception restent gérés dans la plateforme choisie par votre entreprise. Pour les piloter depuis Atelier, votre entreprise doit autoriser la connexion depuis son instance.</p>
    </section>
  );
}
