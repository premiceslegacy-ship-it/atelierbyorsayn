import { useContext, useState, type ReactNode } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { OpenLeadModalContext } from "../lib/leadModal";
import { buildPricingSignupUrl, buildWhatsAppUrl, PRICING_TIERS, SETUP_PRICE, TRIAL_DAYS } from "../data/site";
import { HOME_FAQ } from "../data/home";
import { SiteShell } from "./Shell";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { ConversionLink } from "./ConversionLink";
import { HOME_LEAD_CONFIG, SETUP_LEAD_CONFIG } from "../data/leadForms";
import styles from "./HomePage.module.css";

function DemoRequest({ source }: { source: string }) {
  const openModal = useContext(OpenLeadModalContext);
  return <button type="button" className={styles.primary} onClick={() => openModal(source)}>Demander une démo <ArrowRight aria-hidden="true" /></button>;
}

export default function HomePage({ structuredData }: { structuredData?: ReactNode }) {
  const [leadModalSource, setLeadModalSource] = useState<string | null>(null);
  const isSetupLead = leadModalSource?.endsWith("-done-for-you") ?? false;
  return (
    <OpenLeadModalContext.Provider value={setLeadModalSource}>
      <SiteShell onWhatsAppClick={() => setLeadModalSource("navbar")}>
        {structuredData}
        <main className={styles.page}>
          <section className={styles.hero} aria-labelledby="home-title">
            <div className={styles.heroCopy}>
              <h1 id="home-title"><span>Gérez vos chantiers</span><span>du devis à la facture.</span></h1>
              <p>Préparez vos devis, suivez heures, dépenses et marge de chaque chantier, depuis votre téléphone ou votre ordinateur.</p>
              <DemoRequest source="hero" />
            </div>
            <figure className={styles.heroFigure}>
              <div className={styles.heroScene}>
                <picture className={styles.heroScreen}>
                  <source media="(max-width: 760px)" srcSet="/product/mobile-site.webp" width="390" height="844" />
                  <img src="/product/chantier.webp" alt="Un chantier Atelier avec sa progression, ses tâches et son budget." width="1440" height="1000" fetchPriority="high" decoding="async" />
                </picture>
              </div>
              <figcaption>Vues de l’app, données d’exemple.</figcaption>
            </figure>
          </section>

          <section id="produit" className={styles.product} aria-labelledby="quote-title">
            <div className={styles.sectionIntro}>
              <h2 id="quote-title">Un devis propre,<br />prêt à envoyer.</h2>
              <p>Vos prix du catalogue, vos lignes, votre PDF. Faites signer, puis créez la facture depuis le devis.</p>
            </div>
            <figure className={styles.quoteScene}>
              <picture>
                <source media="(max-width: 760px)" srcSet="/product/mobile-quote.webp" width="390" height="1000" />
                <img src="/product/quote.webp" alt="Un devis Atelier avec ses lignes de travaux, ses prix et son total, modifiable avant envoi." width="1440" height="840" loading="lazy" decoding="async" />
              </picture>
            </figure>
            <div className={styles.bento}>
              <article className={styles.fieldCard}>
                <div className={styles.cardCopy}>
                  <h3>Les heures, au bon chantier.</h3>
                  <p>Retrouvez les pointages de l’équipe, chantier par chantier.</p>
                </div>
                <div className={styles.fieldScene}>
                  <img src="/product/mobile-hours.webp" alt="Les heures Atelier regroupées par personne et par chantier." width="358" height="470" loading="lazy" decoding="async" />
                </div>
              </article>
              <article className={styles.planningCard}>
                <div className={styles.cardCopy}>
                  <h3>Votre semaine de chantier</h3>
                  <p>Vos interventions à venir, chantier par chantier.</p>
                </div>
                <div className={styles.planningScene}>
                  <picture>
                    <source media="(max-width: 760px)" srcSet="/product/mobile-planning.webp" width="358" height="500" />
                    <img src="/product/planning.webp" alt="Trois interventions de l’équipe, réparties du lundi au mercredi dans le planning Atelier." width="450" height="200" loading="lazy" decoding="async" />
                  </picture>
                </div>
              </article>
            </div>
          </section>

          <section className={styles.costs} aria-labelledby="costs-title">
            <div className={styles.costsInner}>
              <div className={styles.costsIntro}>
                <h2 id="costs-title">Votre marge,<br />avant la facture.</h2>
                <p>Budget, dépenses et heures : suivez la marge provisoire de chaque chantier.</p>
              </div>
              <figure className={styles.costsScene}>
                <picture>
                  <source media="(max-width: 760px)" srcSet="/product/mobile-money.webp" width="358" height="536" />
                  <img src="/product/costs.webp" alt="L’onglet Argent d’Atelier : budget, coûts, marge provisoire et alerte sous la marge cible." width="632" height="420" loading="lazy" decoding="async" />
                </picture>
              </figure>
              <div className={styles.allocation}>
                <div>
                  <h3>Une facture.{" "}<br />Deux chantiers.</h3>
                  <p>Répartissez les lignes. Gardez le lien vers la pièce d’origine.</p>
                </div>
                <figure>
                  <picture>
                    <source media="(max-width: 760px)" srcSet="/product/mobile-allocation.webp" width="358" height="418" />
                    <img src="/product/allocation.webp" alt="La répartition enregistrée d’une facture : 600 euros HT et 400 euros HT sur deux chantiers, avec la pièce d’origine." width="528" height="396" loading="lazy" decoding="async" />
                  </picture>
                </figure>
              </div>
            </div>
          </section>

          <section id="tarifs" className={styles.pricing} aria-labelledby="pricing-title">
            <div className={styles.centerIntro}>
              <h2 id="pricing-title">Deux façons de démarrer.</h2>
              <p>Au choix, selon votre besoin d’accompagnement.</p>
            </div>
            <div className={styles.offers}>
              <article className={styles.setup}>
                <div>
                  <h3>Clé en main</h3>
                  <p className={styles.price}>{SETUP_PRICE.toLocaleString("fr-FR")} € <span>HT</span></p>
                  <p className={styles.pricePeriod}>Une seule fois.</p>
                  <ul>
                    {["Configuration adaptée à votre métier", "Reprise de votre catalogue", "Prise en main en direct", "14 jours de support prioritaire"].map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}
                  </ul>
                </div>
                <div>
                  <p className={styles.conditions}>Aucun abonnement Atelier obligatoire ensuite. IA facturée à l’usage. Live vocal non inclus.</p>
                  <DemoRequest source="pricing-done-for-you" />
                </div>
              </article>
              <div className={styles.selfServe}>
                <div className={styles.selfServeHeading}><h3>En autonomie</h3><p>Sans frais de mise en place.</p></div>
                {PRICING_TIERS.map((tier) => (
                  <article className={styles.subscription} key={tier.id}>
                    <div className={styles.subscriptionTitle}><h4>{tier.name}</h4><p><strong>{tier.price} €</strong> HT/mois</p></div>
                    <p className={styles.quota}>{tier.id === "pro" ? "120 échanges, 60 analyses et 60 min de live vocal par mois." : "Échanges et analyses sans quota, 300 min de live vocal par mois."}</p>
                    <p className={styles.conditions}>{tier.trial ? `${TRIAL_DAYS} jours offerts sans carte, après vérification de votre email et des informations de l’entreprise (dont SIRET).` : "Pas d’essai gratuit. Paiement après la création de votre compte."}</p>
                    <ConversionLink className={styles.planLink} href={buildPricingSignupUrl(tier.id)} source="pricing-signup" tier={tier.id} preserveUtm>
                      {tier.trial ? "Essayer Pro" : "Choisir Expert"}<ArrowRight aria-hidden="true" />
                    </ConversionLink>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.faq} aria-labelledby="faq-title">
            <h2 id="faq-title">Avant de démarrer.</h2>
            <div>
              {HOME_FAQ.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<Plus aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={styles.closing} aria-labelledby="closing-title">
            <h2 id="closing-title">Voyons Atelier<br />avec vos chantiers.</h2>
            <p>Une présentation avec Samuel, adaptée à votre entreprise.</p>
            <DemoRequest source="closing" />
          </section>
        </main>
        <LeadCaptureModal
          open={leadModalSource !== null}
          onClose={() => setLeadModalSource(null)}
          whatsappUrl={buildWhatsAppUrl(undefined, leadModalSource ?? "site")}
          config={isSetupLead ? SETUP_LEAD_CONFIG : HOME_LEAD_CONFIG}
          trackingSource={leadModalSource ? `home-${leadModalSource}` : ""}
        />
      </SiteShell>
    </OpenLeadModalContext.Provider>
  );
}
