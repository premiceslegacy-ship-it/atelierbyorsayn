import { useContext, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Mic,
  Play,
  RefreshCw,
} from "lucide-react";
import {
  IconDevis,
  IconConformite,
  IconEquipe,
  IconPropose,
  IconApprend,
} from "./AtelierIcons";
import { getArticles, type Article } from "../lib/articles";
import { OpenLeadModalContext } from "../lib/leadModal";
import { buildWhatsAppUrl, FAQ_ITEMS } from "../data/site";
import { ProofStrip } from "./ProofStrip";
import { Pricing } from "./Pricing";
import { SiteShell } from "./Shell";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { HOME_LEAD_CONFIG, SETUP_LEAD_CONFIG } from "../data/leadForms";

/** Bouton CTA WhatsApp de la home : ouvre la modale de capture au lieu d'un lien direct. */
function WhatsAppCta({ className, source, children }: { className: string; source: string; children: ReactNode }) {
  const openModal = useContext(OpenLeadModalContext);
  return (
    <button type="button" className={className} onClick={() => openModal(source)}>
      {children}
    </button>
  );
}


const demoSteps = [
  { label: "Vous dictez", note: "Vous dictez les éléments utiles après la visite." },
  { label: "Sarah rassemble", note: "Sarah retrouve le contexte du client et prépare le brief." },
  { label: "Sarah prépare le devis", note: "Les sources de prix sont visibles. Toute estimation reste à vérifier." },
  { label: "Vous vérifiez", note: "Vous relisez, vous corrigez, puis décidez si le devis part." },
];

const demoDictation = "Pour un chantier de rénovation de salle de bain, 6 m². Dépose de la baignoire et de l'ancien carrelage, pose d'une douche italienne 90 par 120, carrelage 60 par 60 au sol, faïence sur 14 m², un meuble vasque, un sèche-serviettes, mise aux normes de l'électricité et peinture du plafond.";

const demoContext = [
  { label: "Client", value: "Client de démonstration", detail: "Données illustratives" },
  { label: "Chantier", value: "Salle de bain, 6 m²", detail: "Cas de rénovation" },
  { label: "Prix", value: "Catalogue + anciens devis", detail: "Sources à vérifier" },
  { label: "TVA", value: "10 % proposée", detail: "À vérifier selon le chantier" },
];

/** Totaux et lignes du scénario de démonstration. Les prix sont illustratifs, pas une offre ni un devis client. */
const demoQuote = {
  reference: "Rénovation salle de bain",
  lines: [
    { label: "Dépose baignoire, carrelage, évacuation", amount: "780 €", source: "Devis précédent", tone: "ok" },
    { label: "Douche italienne 90 × 120", amount: "1 450 €", source: "Catalogue", tone: "ok" },
    { label: "Meuble vasque et sèche-serviettes", amount: "1 200 €", source: "Catalogue", tone: "ok" },
    { label: "Carrelage sol, faïence 14 m², étanchéité", amount: "1 862 €", source: "Catalogue", tone: "ok" },
    { label: "Mise aux normes électricité", amount: "640 €", source: "Estimé, à vérifier", tone: "warn" },
    { label: "Peinture du plafond", amount: "132 €", source: "Devis précédent", tone: "ok" },
  ],
  totalHt: "6 064 € HT",
  totalTtc: "6 670,40 € TTC",
  warning: "1 prix estimé, signalé pour relecture",
};

function Demo() {
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState(0);
  const [sent, setSent] = useState(false);

  const goTo = (index: number) => {
    setStarted(true);
    setActive(index);
    setSent(false);
  };

  return (
    <section id="demo" className="section section--dark demo-section">
      <div className="section-heading section-heading--center">
        <h2>La visite devient un devis à relire.</h2>
        <p>Sarah prépare un brouillon à partir du brief et des prix disponibles. Vous vérifiez les lignes et gardez la décision d'envoyer.</p>
        <p className="demo-disclaimer">Exemple guidé : ces informations et montants illustrent le parcours. La démonstration n'envoie aucun document ; vérifiez prix, quantités et TVA dans votre cas.</p>
      </div>
      <ul className="demo-sarah-strip">
        <li><IconPropose aria-hidden="true" />Sarah propose une action et en explique la raison.</li>
        <li><IconApprend aria-hidden="true" />Elle utilise le contexte validé dans Atelier.</li>
        <li><IconConformite aria-hidden="true" />Vous gardez la main sur les actions sensibles.</li>
      </ul>
      <div className="demo-shell">
        <nav className="demo-sidebar" aria-label="Étapes de la démonstration">
          {demoSteps.map((step, index) => (
            <button
              key={step.label}
              type="button"
              aria-current={active === index ? "step" : undefined}
              aria-label={`Étape ${index + 1} : ${step.label}`}
              onClick={() => goTo(index)}
              className={active === index ? "is-active" : ""}
            >
              <span className="demo-step-index">{String(index + 1).padStart(2, "0")}</span>
              {step.label}
            </button>
          ))}
        </nav>
        <div className="demo-phone" role="region" aria-label="Démonstration interactive de préparation d'un devis">
          <div className="demo-phone__top"><img src="/icon_meta-48.png" alt="" width="22" height="22" /> Atelier · Sarah <span className="status-dot" /></div>
          <div className="demo-conversation demo-conversation--sim">
            {!started && (
              <div className="demo-idle">
                <div className="demo-idle-scene" aria-hidden="true">
                  <div className="demo-idle-invoice">
                    <Mic aria-hidden="true" className="demo-idle-invoice__icon" />
                    <span>Visite dictée</span>
                    <b>0:24</b>
                  </div>
                  <div className="demo-idle-track">
                    <i />
                  </div>
                  <div className="demo-idle-bell"><IconDevis className="demo-idle-bell__icon" /></div>
                </div>
                <p className="demo-prompt">Une visite dictée, un devis détaillé prêt à relire.</p>
                <p className="demo-note">Quatre étapes. Rien ne part sans votre validation.</p>
                <button className="demo-validate" type="button" onClick={() => goTo(0)}><Play aria-hidden="true" /> Lancer la démonstration</button>
              </div>
            )}
            {started && active === 0 && (
              <>
                <div className="demo-bubble demo-bubble--user demo-stagger" style={{ animationDelay: "0.2s" }}>
                  <div className="demo-wave" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.08}s` }} />)}</div>
                  <span>0:24</span>
                </div>
                <p className="demo-transcript demo-stagger" style={{ animationDelay: "0.9s" }}>« {demoDictation} »</p>
              </>
            )}
            {started && active === 1 && (
              <>
                <div className="demo-sarah-line demo-stagger"><span className="sarah-orb sarah-orb--mini">
                  <picture>
                    <source srcSet="/sarah-avatar-144.avif" type="image/avif" />
                    <img src="/sarah-avatar-144.webp" alt="" width="144" height="144" />
                  </picture>
                </span><p>Le client est retrouvé dans Atelier. Sarah prépare le brief à partir des informations disponibles.</p></div>
                <div className="demo-chips">
                  {demoContext.map((chip, index) => (
                    <div className="demo-chip demo-stagger" style={{ animationDelay: `${0.7 + index * 0.6}s` }} key={chip.label}>
                      <span>{chip.label}</span><strong>{chip.value}</strong><small>{chip.detail}</small>
                    </div>
                  ))}
                </div>
              </>
            )}
            {started && active === 2 && (
              <>
                <div className="demo-sarah-line demo-stagger"><span className="sarah-orb sarah-orb--mini">
                  <picture>
                    <source srcSet="/sarah-avatar-144.avif" type="image/avif" />
                    <img src="/sarah-avatar-144.webp" alt="" width="144" height="144" />
                  </picture>
                </span><p>Sarah prépare les lignes depuis votre catalogue et vos anciens devis.</p></div>
                <div className="demo-doc demo-doc--quote demo-stagger" style={{ animationDelay: "0.5s" }}>
                  <div className="demo-doc__head"><strong>{demoQuote.reference}</strong><span>6 lignes</span></div>
                  {demoQuote.lines.map((line, index) => (
                    <div className="demo-doc__line demo-doc__line--quote demo-stagger" style={{ animationDelay: `${1.1 + index * 0.55}s` }} key={line.label}>
                      <span>{line.label}<em className={`demo-source demo-source--${line.tone}`}>{line.source}</em></span>
                      <strong>{line.amount}</strong>
                    </div>
                  ))}
                  <div className="demo-doc__total demo-stagger" style={{ animationDelay: "4.6s" }}>
                    <span>Total</span><strong>{demoQuote.totalHt}</strong>
                  </div>
                  <div className="demo-doc__badge demo-doc__badge--warn demo-stagger" style={{ animationDelay: "5.4s" }}>{demoQuote.warning}</div>
                </div>
              </>
            )}
            {started && active === 3 && !sent && (
              <>
                <div className="demo-doc demo-doc--compact demo-stagger">
                  <div className="demo-doc__head"><strong>{demoQuote.reference}</strong><span>{demoQuote.totalTtc} · prêt à partir</span></div>
                  <div className="demo-doc__line"><span>Lignes et sources relues</span><strong>✓</strong></div>
                  <div className="demo-doc__line"><span>Prix estimé confirmé par vous</span><strong>✓</strong></div>
                </div>
                <button className="demo-validate demo-stagger" style={{ animationDelay: "0.8s" }} type="button" onClick={() => setSent(true)} aria-label="Envoyer le devis, simulation uniquement : aucun document réel ne sera transmis"><Check aria-hidden="true" /> Envoyer le devis</button>
              </>
            )}
            {started && active === 3 && sent && (
              <div className="demo-sent">
                <div className="demo-sent__check"><Check aria-hidden="true" /></div>
                <p className="demo-prompt">Démonstration terminée.</p>
                <p className="demo-note">Aucun devis n'a été envoyé. Cette démonstration s'arrête avant toute transmission.</p>
                <button className="demo-replay" type="button" onClick={() => goTo(0)}><RefreshCw aria-hidden="true" /> Revoir la démonstration</button>
              </div>
            )}
            {started && !(active === 3 && sent) && (
              <>
                <p className="demo-label" aria-live="polite">{demoSteps[active].label}</p>
                <p className="demo-note">{demoSteps[active].note}</p>
                {active < demoSteps.length - 1 && (
                  <button
                    key="demo-next-step"
                    className="demo-validate demo-next"
                    type="button"
                    onClick={() => goTo(active + 1)}
                  >
                    Étape suivante : {demoSteps[active + 1].label} <ArrowRight aria-hidden="true" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
        <div className="demo-context">
          <p className="eyebrow">Contexte actif</p>
          <div><IconEquipe /> <span><strong>Client de démonstration</strong>Données illustratives</span></div>
          <div><IconDevis /> <span><strong>Salle de bain, 6 m²</strong>Cas de rénovation</span></div>
          <div><IconApprend /> <span><strong>Catalogue et devis</strong>Sources de prix à vérifier</span></div>
        </div>
      </div>
      <div className="demo-cta">
        <p>Vous avez vu le parcours. Choisissez ensuite le mode de démarrage qui vous convient.</p>
        <div>
          <a className="button button--primary" href="#tarifs">Voir les tarifs <ArrowRight aria-hidden="true" /></a>
          <WhatsAppCta className="button button--glass" source="demo">
            <MessageCircle aria-hidden="true" /> Poser une question
          </WhatsAppCta>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ structuredData }: { structuredData?: ReactNode }) {
  const articles = getArticles().slice(0, 3);
  const [leadModalSource, setLeadModalSource] = useState<string | null>(null);
  const isSetupLead = leadModalSource?.endsWith("-done-for-you") ?? false;
  const whatsappUrl = buildWhatsAppUrl(undefined, leadModalSource ?? "site");

  return (
    <OpenLeadModalContext.Provider value={setLeadModalSource}>
      <SiteShell darkHeader onWhatsAppClick={() => setLeadModalSource("navbar")}>
        {structuredData}
        <HomeContent articles={articles} />
        <LeadCaptureModal
          open={leadModalSource !== null}
          onClose={() => setLeadModalSource(null)}
          whatsappUrl={whatsappUrl}
          config={isSetupLead ? SETUP_LEAD_CONFIG : HOME_LEAD_CONFIG}
          trackingSource={leadModalSource ? `home-${leadModalSource}` : ""}
        />
      </SiteShell>
    </OpenLeadModalContext.Provider>
  );
}

function HomeContent({ articles }: { articles: Article[] }) {
  return (
    <main className="home-page">
      <section className="hero">
        <picture className="hero__image">
          <source
            type="image/avif"
            srcSet="/images/hero-chantier-v2-640.avif 640w, /images/hero-chantier-v2-960.avif 960w, /images/hero-chantier-v2.avif 1600w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/images/hero-chantier-v2-640.webp 640w, /images/hero-chantier-v2-960.webp 960w, /images/hero-chantier-v2.webp 1600w"
            sizes="100vw"
          />
          <img
            src="/images/hero-chantier-v2.webp"
            alt="Artisan du bâtiment consulte une tablette sur un chantier"
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="hero__content">
          <h1>Vos devis, factures et chantiers<br /><span>au même endroit.</span></h1>
          <p className="hero__lead">Sarah peut préparer un brouillon avec vos informations et vos prix. Vous vérifiez, puis décidez de l'envoi.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#tarifs">Comparer les offres <ArrowRight aria-hidden="true" /></a>
            <a className="hero__secondary-link" href="#demo">Voir le devis de démonstration <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <ProofStrip />

      <section id="benefices" className="section home-overview">
        <div className="section-heading section-heading--split">
          <div><h2>Le brief, les prix, le devis à relire.</h2></div>
          <p>Sarah prépare un brouillon à partir de votre visite, de votre catalogue et de vos anciens devis. Une estimation reste à vérifier ; vous validez avant tout envoi.</p>
        </div>
        <ol className="home-flow" aria-label="Étapes de préparation d'un devis">
          <li><span>Votre visite</span><strong>Dictez les travaux</strong></li>
          <li><span>Atelier</span><strong>Retrouvez les sources de prix</strong></li>
          <li><span>Vous</span><strong>Relisez puis validez l'envoi</strong></li>
        </ol>
        <p className="home-overview__note">Les prix, quantités et la TVA dépendent du chantier. Les estimations sont signalées pour vérification.</p>
        <div className="section-cta">
          <p><strong>Vous gardez la main sur le devis.</strong><br />Découvrez les offres ou demandez si Atelier convient à votre entreprise.</p>
          <div>
            <a className="button button--primary" href="#tarifs">Voir les offres <ArrowRight aria-hidden="true" /></a>
            <WhatsAppCta className="button button--dark" source="benefits">
              <MessageCircle aria-hidden="true" /> Poser une question
            </WhatsAppCta>
          </div>
        </div>
      </section>

      <Demo />

      <Pricing />


      <section className="section faq-section">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">Les questions franches</p><h2>Avant de confier une partie du bureau à Sarah.</h2></div>
          <p>Pas de jargon, pas de ligne cachée.<br />Si votre cas est particulier, Samuel vous répond directement.</p>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question}>
              <summary>{item.question}<ChevronDown /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="section-cta">
          <p><strong>Une question qui n'est pas dans la liste ?</strong> Samuel répond directement, sans script ni engagement.</p>
          <div>
            <a className="button button--primary" href="#tarifs">Gagner du temps <ArrowRight aria-hidden="true" /></a>
            <WhatsAppCta className="button button--dark" source="faq">
              <MessageCircle aria-hidden="true" /> Poser ma question
            </WhatsAppCta>
          </div>
        </div>
      </section>

      <section className="section journal-preview">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow">Le journal Atelier</p><h2>Les bons repères pour mieux gérer vos chantiers.</h2></div>
          <Link className="text-link" to="/blog">Voir tous les articles <ArrowRight /></Link>
        </div>
        <div className="article-grid">
          {articles.map((article) => (
            <Link className="article-card" to={`/blog/${article.slug}`} key={article.slug}>
              <picture><source srcSet={article.heroImage.replace(".webp", ".avif")} type="image/avif" /><img src={article.heroImage} alt="" width="1200" height="750" loading="lazy" /></picture>
              <div><p className="eyebrow">{article.pillar}</p><h3>{article.title}</h3><span>{article.readingMinutes} min de lecture <ArrowRight /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="closing-section">
        <div>
          <p className="eyebrow eyebrow--light">Atelier par Orsayn</p>
          <h2>Vous gardez les décisions.<br /><span>Atelier prépare le suivi.</span></h2>
          <p>Parlez de votre quotidien à Samuel. Il vous aidera à vérifier si Atelier correspond à votre entreprise.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#tarifs">Comparer les offres <ArrowRight aria-hidden="true" /></a>
            <WhatsAppCta className="button button--glass" source="closing">
              Poser une question <ArrowRight />
            </WhatsAppCta>
          </div>
        </div>
      </section>
    </main>
  );
}
