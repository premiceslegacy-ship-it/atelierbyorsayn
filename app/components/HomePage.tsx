import { useContext, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowRight, CalendarDays, ChartColumn, Check, Clock, FileCheck2, FileCode2, FileSignature, FileText, Folder,
  Inbox, Mic, Package, Plus, Receipt, Ruler, Star, Users, Wrench,
} from "lucide-react";
import { OpenLeadModalContext } from "../lib/leadModal";
import { buildWhatsAppUrl, buildPricingSignupUrl, TRIAL_DAYS } from "../data/site";
import { HOME_FAQ, HOME_NOTES, TESTIMONIALS } from "../data/home";
import { MARKET_SUBSCRIPTIONS, SETUP_AI_MONTHLY, SETUP_PRICE } from "../data/site";
import { HOME_LEAD_CONFIG, SETUP_LEAD_CONFIG } from "../data/leadForms";
import { getArticles } from "../lib/articles";
import { SiteShell } from "./Shell";
import { LeadCaptureModal } from "./LeadCaptureModal";
import { ConversionLink } from "./ConversionLink";
import { Pricing } from "./Pricing";
import { Glass } from "./home/Glass";
import { useLiquidGlass } from "../lib/useLiquidGlass";
import {
  AppWindow, ChantierMoneyContent, QuoteContent, Screen, TodayContent,
} from "./home/AppUI";
import { DictationScene, HoursScene, ImportScene, PocketScene, SentScene, SetupScene, SplitScene, TeamScene } from "./home/Scenes";
import { euro, MARTIN_QUOTE, type DemoQuote } from "./home/demo";
import h from "./home/Home.module.css";

export function DemoButton({ source, label = "Récupérer mes soirées" }: { source: string; label?: string }) {
  const openModal = useContext(OpenLeadModalContext);
  return <button type="button" className={h.primary} onClick={() => openModal(source)}>{label}<ArrowRight aria-hidden="true" /></button>;
}

export function TrialLink({ source }: { source: string }) {
  return <ConversionLink className={h.textLink} href={buildPricingSignupUrl("pro")} source={source} tier="pro" preserveUtm>Essayer {TRIAL_DAYS} jours, sans carte<ArrowRight aria-hidden="true" /></ConversionLink>;
}

function Note({ n }: { n: number }) {
  return <sup className={h.noteRef}><a href={`#note-${n}`} aria-label={`Source ${n}`}>{n}</a></sup>;
}

function AppNotification({ className, title, text, time, dark }: { className?: string; title: string; text: string; time?: string; dark?: boolean }) {
  return <Glass className={className} icon="/icon_meta-48.png" title={title} text={text} time={time} dark={dark} decorative />;
}

function SentNotification({ className, dark, quote = MARTIN_QUOTE }: { className?: string; dark?: boolean; quote?: DemoQuote }) {
  const suffix = quote.totalLabel === "Total HT" ? "HT" : "TTC";
  return <AppNotification dark={dark} className={className} title="Devis DEV-2026-001 envoyé" text={`${quote.client} - ${euro(quote.total)} ${suffix}`} time="à l’instant" />;
}

const HOME_TITLE = <>Envoyez vos devis <br />depuis le chantier.</>;
const HOME_TEXT = "Dictez les travaux, Sarah chiffre avec vos prix. Rien à retaper le soir.";

/** Le hero de l'accueil (photo de chantier) et celui des pages métier (fond uni, devis du métier). */
export function Hero({ title = HOME_TITLE, text = HOME_TEXT, quote = MARTIN_QUOTE, photo = true, titleId = "home-title" }: { title?: ReactNode; text?: string; quote?: DemoQuote; photo?: boolean; titleId?: string }) {
  const label = `L’écran du devis DEV-2026-001 dans Atelier : ${quote.lines.length} lignes de travaux, ${quote.totalLabel.toLowerCase()} ${euro(quote.total)}, et la notification d’envoi à ${quote.client}.`;
  return (
    <section className={`${h.hero} ${photo ? h.onSite : h.heroPlain}`} aria-labelledby={titleId}>
      {photo && (
        <div className={h.heroFrame}>
          <picture>
            <source type="image/avif" srcSet="/images/home/hero-chantier-720.avif 720w, /images/home/hero-chantier-1100.avif 1100w, /images/home/hero-chantier-1672.avif 1672w" sizes="100vw" />
            <img src="/images/home/hero-chantier-1672.webp" srcSet="/images/home/hero-chantier-720.webp 720w, /images/home/hero-chantier-1100.webp 1100w, /images/home/hero-chantier-1672.webp 1672w" sizes="100vw" width="1672" height="941" alt="Un plâtrier enduit un mur ; sur l’établi, le plan du chantier, un mètre et un niveau." fetchPriority="high" />
          </picture>
        </div>
      )}
      <div className={h.heroCopy}>
        <h1 id={titleId}>{title}</h1>
        <p>{text}</p>
        <div className={h.actions}>
          <DemoButton source="hero" label={photo ? "Demander une démo" : undefined} />
          <TrialLink source="hero-trial" />
        </div>
      </div>
      <div className={h.heroApp} role="img" aria-label={label}>
        <div className={h.heroWindow}><Screen w={1280} h={760}><AppWindow active="Documents"><QuoteContent quote={quote} /></AppWindow></Screen></div>
        <SentNotification className={h.heroGlass} quote={quote} />
      </div>
    </section>
  );
}

const EVENINGS = [
  { day: "Lun", task: "Devis Martin", minutes: 130 },
  { day: "Mar", task: "Relances et acomptes", minutes: 150 },
  { day: "Mer", task: "Heures de l’équipe", minutes: 110 },
  { day: "Jeu", task: "Factures fournisseurs", minutes: 160 },
  { day: "Ven", task: "Devis Leroy", minutes: 105 },
  { day: "Sam", task: "Papiers du mois", minutes: 146 },
];
const hm = (minutes: number) => `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`;

const FIVE_YEARS_IN_MONTHS = 60;
/** Économie sur 5 ans du clé en main face à EBP Bâtiment Pro, même calcul que le comparatif des tarifs. */
const FIVE_YEARS_EBP = MARKET_SUBSCRIPTIONS[0].monthly * FIVE_YEARS_IN_MONTHS;
const FIVE_YEARS_US = SETUP_PRICE + SETUP_AI_MONTHLY * FIVE_YEARS_IN_MONTHS;
const SAVED_FIVE_YEARS = FIVE_YEARS_EBP - FIVE_YEARS_US;

const AI_LOGOS = [
  { name: "Claude", src: "/images/ai/claude.svg" },
  { name: "ChatGPT", src: "/images/ai/chatgpt.svg" },
  { name: "Gemini", src: "/images/ai/gemini.svg" },
];

/** Les IA que le lecteur connaît déjà, reliées à Sarah, l'IA d'Atelier branchée sur ses prix. */
function AiMap() {
  return (
    <div className={h.aiMap}>
      <div className={h.aiLogos}>
        {AI_LOGOS.map((logo) => <span key={logo.name}><img src={logo.src} alt="" width="24" height="24" loading="lazy" /></span>)}
      </div>
      <svg className={h.aiWires} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 16 C 55 16, 45 50, 100 50" />
        <path d="M0 50 L 100 50" />
        <path d="M0 84 C 55 84, 45 50, 100 50" />
      </svg>
      <div className={h.aiHub}>
        <span className={h.sarahOrb}><img src="/sarah-avatar-144.webp" alt="" width="144" height="144" loading="lazy" /></span>
        <b>Sarah</b>
        <small>Vos prix, vos chantiers</small>
      </div>
    </div>
  );
}

function Problem() {
  const longest = Math.max(...EVENINGS.map((item) => item.minutes));
  return (
    <section className={h.problem} aria-labelledby="problem-title">
      <div className={h.sectionHead}>
        <h2 id="problem-title">Chaque semaine, 13 h 21<br />de paperasse.<Note n={1} /></h2>
        <p>Le temps moyen d’un patron de TPE du bâtiment sur l’administratif. Souvent le soir, après le chantier.</p>
      </div>
      <div className={h.problemGrid}>
        <figure className={`${h.tile} ${h.weekTile}`} role="img" aria-label="Une semaine type : 13 heures 21 d’administratif réparties sur les soirées et le samedi.">
          <div className={h.weekChart} aria-hidden="true">
            {EVENINGS.map((item) => (
              <div key={item.day} className={h.weekCol}>
                <span className={h.weekTask}>{item.task}</span>
                <span className={h.weekBar} style={{ height: `${(item.minutes / longest) * 100}%` }}><b>{hm(item.minutes)}</b></span>
                <small>{item.day}</small>
              </div>
            ))}
          </div>
          <figcaption aria-hidden="true"><strong>13 h 21</strong> de devis, relances, heures et factures. Une journée et demie de chantier.</figcaption>
        </figure>
        <div className={h.factTiles}>
          <div className={h.tile}>
            <div className={h.factArt} aria-hidden="true"><AiMap /></div>
            <div><strong className={h.factNumber}>87 %<Note n={2} /></strong><p>des entrepreneurs du bâtiment américains comptent sur l’IA pour changer leur façon de travailler.</p></div>
          </div>
          <div className={h.tile}>
            <div className={h.factArt} aria-hidden="true">
              <div className={h.duel}>
                <span><i style={{ width: "100%" }} /><em>EBP Bâtiment Pro - {FIVE_YEARS_EBP.toLocaleString("fr-FR")} €</em></span>
                <span><i className={h.duelUs} style={{ width: `${(FIVE_YEARS_US / FIVE_YEARS_EBP) * 100}%` }} /><em>Atelier - {FIVE_YEARS_US.toLocaleString("fr-FR")} €</em></span>
              </div>
            </div>
            <div><strong className={h.factNumber}>{SAVED_FIVE_YEARS.toLocaleString("fr-FR")} €<Note n={3} /></strong><p>gardés en 5 ans face à EBP Bâtiment Pro, avec le clé en main d’Atelier.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section id="produit" className={h.overview} aria-labelledby="overview-title">
      <div className={h.sectionHead}>
        <h2 id="overview-title">Toute l’entreprise, sur un seul écran.</h2>
        <p>Le matin, Atelier vous dit quoi suivre : le créneau du jour, la marge qui glisse, le devis à relancer.</p>
      </div>
      <figure className={h.poste} role="img" aria-label="L’écran Aujourd’hui d’Atelier ouvert sur un ordinateur posé sur l’établi du chantier : deux points à suivre, le planning du jour et le chiffre du mois.">
        <picture>
          <source type="image/avif" srcSet="/images/home/poste-chantier-1100.avif 1100w, /images/home/poste-chantier-1672.avif 1672w" sizes="(max-width: 900px) 180vw, 2200px" />
          <img src="/images/home/poste-chantier-1672.webp" srcSet="/images/home/poste-chantier-1100.webp 1100w, /images/home/poste-chantier-1672.webp 1672w" sizes="(max-width: 900px) 180vw, 2200px" width="1672" height="941" alt="" loading="lazy" decoding="async" />
        </picture>
        <div className={h.laptopScreen}><Screen w={1280} h={714}><AppWindow active="Aujourd’hui"><TodayContent /></AppWindow></Screen></div>
      </figure>
    </section>
  );
}

export function Vignette({ className, label, scene, title, text }: { className?: string; label: string; scene: ReactNode; title: string; text: string }) {
  return (
    <article className={`${h.vignette} ${className ?? ""}`}>
      <div className={h.scene} role="img" aria-label={label}>{scene}</div>
      <div className={h.vignetteCopy}><h3>{title}</h3><p>{text}</p></div>
    </article>
  );
}

export interface VignetteCopy { title: string; text: string }
export interface VignetteSet { dictation: VignetteCopy; pocket: VignetteCopy; team: VignetteCopy; hours: VignetteCopy; split: VignetteCopy }

const HOME_VIGNETTES: VignetteSet = {
  dictation: { title: "Vous dictez. Le devis est prêt.", text: "Sarah prépare les lignes avec vos prix. Vous relisez, vous envoyez." },
  pocket: { title: "Le chantier tient dans la poche.", text: "Tâches, photos, heures : votre équipe avance depuis son téléphone." },
  team: { title: "L’équipe sait où aller.", text: "Chaque créneau a son chantier et ses personnes." },
  hours: { title: "Chaque heure a son chantier.", text: "Les heures pointées entrent dans le coût du chantier." },
  split: { title: "Une facture, deux chantiers.", text: "Répartissez un achat et gardez le lien vers l’original." },
};

export function Features({ heading = "Du premier appel au dernier règlement.", copy = HOME_VIGNETTES, quote = MARTIN_QUOTE }: { heading?: string; copy?: VignetteSet; quote?: DemoQuote }) {
  const suffix = quote.totalLabel === "Total HT" ? "HT" : "TTC";
  return (
    <section className={h.features} aria-labelledby="features-title">
      <div className={h.sectionHead}>
        <h2 id="features-title">{heading}</h2>
      </div>
      <div className={h.bento}>
        <Vignette
          className={h.wide}
          label={`Vous décrivez les travaux à Sarah : « ${quote.prompt} » Avec les prix de votre catalogue, elle prépare le devis DEV-2026-001 : ${quote.lines.length} lignes, ${euro(quote.total)} ${suffix}.`}
          {...copy.dictation}
          scene={<DictationScene quote={quote} />}
        />
        <Vignette
          className={h.narrow}
          label="La fiche du chantier Maison Martin sur téléphone ; Marc Dubois vient de terminer la préparation et une photo a été ajoutée."
          {...copy.pocket}
          scene={<PocketScene />}
        />
        <Vignette
          label="Julien et Marc sont assignés mardi 8 décembre à 8 heures à la pose des réseaux, salle de bain Maison Martin."
          {...copy.team}
          scene={<TeamScene />}
        />
        <Vignette
          label="16 heures cette semaine sur le chantier Maison Martin : 8 heures pour Julien Morel, 8 heures pour Marc Dubois."
          {...copy.hours}
          scene={<HoursScene />}
        />
        <Vignette
          label="Une facture Plomberie Rhône de 1 000 euros répartie : 600 euros sur la cuisine Famille Leroy, 400 euros sur la salle de bain Maison Martin."
          {...copy.split}
          scene={<SplitScene />}
        />
      </div>
    </section>
  );
}

function Margin() {
  return (
    <section className={h.margin} aria-labelledby="margin-title">
      <div className={h.sectionHead}>
        <h2 id="margin-title">Ce que le chantier vous laisse, avant de facturer.</h2>
        <p>Matériel, sous-traitance et heures s’additionnent sur le chantier. Atelier vous prévient dès que la marge passe sous votre cible.</p>
      </div>
      <figure className={h.marginShot} role="img" aria-label="L’onglet Argent du chantier Maison Martin : marge sur budget 29,8 %, coûts 2 984 euros pour un budget de 4 250 euros, alerte sous la cible de 30 %.">
        <Screen w={1280} h={720}><AppWindow active="Chantiers"><ChantierMoneyContent /></AppWindow></Screen>
        <AppNotification className={h.marginNotif} title="Marge sous votre cible" text="29,8 % sur Salle de bain - Maison Martin" />
      </figure>
    </section>
  );
}

const MODULES = [
  { icon: FileText, label: "Devis" }, { icon: Receipt, label: "Factures" }, { icon: FileSignature, label: "Signature" },
  { icon: FileCheck2, label: "Situations" }, { icon: Folder, label: "Chantiers" }, { icon: CalendarDays, label: "Planning" },
  { icon: Clock, label: "Heures" }, { icon: Package, label: "Dépenses" }, { icon: Inbox, label: "Catalogue" },
  { icon: Ruler, label: "Pré-métré" }, { icon: Wrench, label: "Entretien" }, { icon: ChartColumn, label: "Rapports" },
  { icon: Users, label: "Équipes" }, { icon: FileCode2, label: "Factur-X" },
];

function Stars({ count }: { count: number }) {
  return <span className={h.stars} role="img" aria-label={`${count} étoiles sur 5`}>{Array.from({ length: 5 }, (_, i) => <Star key={i} className={i < count ? h.starOn : h.starOff} aria-hidden="true" />)}</span>;
}

/** La carte Sarah : une demande dictée, le brouillon prêt avec les prix du catalogue, le champ de saisie à halo. */
function SarahCard({ quote }: { quote: DemoQuote }) {
  return (
    <div className={h.sarahChat} role="img" aria-label={`Une demande dictée à Sarah : « ${quote.prompt} » Elle répond avec un brouillon de ${quote.lines.length} lignes, ${quote.totalLabel.toLowerCase()} ${euro(quote.total)}, pour ${quote.client}.`}>
      <p className={h.chatUser} aria-hidden="true">{quote.prompt}</p>
      <div className={h.chatSarah} aria-hidden="true">
        <span className={h.sarahOrb}><img src="/sarah-avatar-144.webp" alt="" width="144" height="144" loading="lazy" /></span>
        <div>
          <b>Sarah</b>
          <span className={h.found}><Check />{quote.lines.length} lignes trouvées dans votre catalogue</span>
          <p>Brouillon prêt avec vos prix.</p>
          <div className={h.draft}>
            <div className={h.draftHead}><FileText /><b>DEV-2026-001</b><small>{quote.client}</small></div>
            <ul>{quote.lines.map((line) => <li key={line.label}><span>{line.short ?? line.label}</span><b>{euro(line.amount)}</b></li>)}</ul>
            <div className={h.draftTotal}><span>{quote.totalLabel}</span><strong>{euro(quote.total)}</strong></div>
          </div>
          <span className={h.draftActions}><i>Ouvrir le devis</i><i>Modifier</i></span>
        </div>
      </div>
      <div className={h.composer} aria-hidden="true"><span>Demandez à Sarah…</span><i><Mic /></i></div>
    </div>
  );
}

function Proof() {
  return (
    <section className={h.proof} aria-labelledby="proof-title">
      <div className={h.sectionHead}>
        <h2 id="proof-title">Le devis d’abord.<br />Tout le reste ensuite.</h2>
        <p>Le devis se dicte à Sarah. Heures, chantiers et factures suivent dans le même outil.</p>
      </div>
      <div className={h.proofGrid}>
        <article className={`${h.proofCard} ${h.proofSarah}`}>
          <SarahCard quote={MARTIN_QUOTE} />
          <h3>Sarah prépare. Vous relisez.</h3>
        </article>
        <article className={`${h.proofCard} ${h.proofModules}`}>
          <div className={h.modulesPanel} aria-hidden="true">
            <div className={h.chips}>{MODULES.map(({ icon: Icon, label }) => <span key={label}><Icon />{label}</span>)}</div>
          </div>
          <h3>Le reste est déjà dedans.</h3>
        </article>
      </div>
      {TESTIMONIALS.length > 0 && (
        <div className={h.quotes}>
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.name} className={h.quote}>
              {item.stars ? <Stars count={item.stars} /> : null}
              <p>« {item.quote} »</p>
              <footer>{item.photo && <img src={item.photo} alt="" width="48" height="48" loading="lazy" />}<span><b>{item.name}</b><small>{item.trade} - {item.city}</small></span></footer>
            </blockquote>
          ))}
        </div>
      )}
    </section>
  );
}

export function Steps() {
  return (
    <section className={h.steps} aria-labelledby="steps-title">
      <div className={h.sectionHead}>
        <h2 id="steps-title">On installe. Vous chiffrez.</h2>
        <p>Avec le clé en main, vous n’ouvrez pas un logiciel vide.</p>
      </div>
      <ol className={h.stepList}>
        <li>
          <div className={h.stepScene}><ImportScene /></div>
          <h3><span>1</span>On reprend vos prix</h3>
          <p>Vos ouvrages, vos unités, vos tarifs, depuis vos anciens devis et vos fichiers.</p>
        </li>
        <li>
          <div className={h.stepScene}><SetupScene /></div>
          <h3><span>2</span>On règle Atelier avec vous</h3>
          <p>Logo, mentions, taux horaire, équipe : tout est prêt pour votre métier.</p>
        </li>
        <li>
          <div className={h.stepScene}><SentScene /></div>
          <h3><span>3</span>Votre premier devis part</h3>
          <p>Vous dictez un chantier à Sarah, vous relisez, vous envoyez.</p>
        </li>
      </ol>
    </section>
  );
}

export function Faq({ items = HOME_FAQ, title = "Les questions qu’on nous pose.", source = "faq" }: { items?: { question: string; answer: string }[]; title?: string; source?: string }) {
  return (
    <section className={h.faq} aria-labelledby="faq-title">
      <div className={h.faqHead}>
        <h2 id="faq-title">{title}</h2>
        <p>Une autre ? <a href={buildWhatsAppUrl(undefined, source)} target="_blank" rel="noreferrer">Écrivez à Samuel sur WhatsApp</a>.</p>
      </div>
      <div className={h.faqList}>
        {items.map((item) => (
          <details key={item.question}>
            <summary>{item.question}<Plus aria-hidden="true" /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Journal() {
  const articles = getArticles().slice(0, 3);
  if (articles.length === 0) return null;
  return (
    <section className={h.journal} aria-labelledby="journal-title">
      <div className={h.journalHead}>
        <h2 id="journal-title">Les guides d’Atelier.</h2>
        <Link className={h.textLink} to="/blog">Tous les articles<ArrowRight aria-hidden="true" /></Link>
      </div>
      <div className={h.articles}>
        {articles.map((article) => (
          <Link key={article.slug} to={`/blog/${article.slug}`} className={h.article}>
            {article.heroImage && <img src={article.heroImage} alt="" width="640" height="360" loading="lazy" decoding="async" />}
            <span><small>{article.pillar}</small><b>{article.title}</b></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Closing({ quote = MARTIN_QUOTE }: { quote?: DemoQuote }) {
  return (
    <section className={h.closing} aria-labelledby="closing-title">
      <div className={h.closingCard}>
        <SentNotification dark className={h.closingNotif} quote={quote} />
        <h2 id="closing-title">Votre prochain devis peut partir ce soir.</h2>
        <p>Samuel vous montre Atelier sur vos propres devis, en direct sur WhatsApp.</p>
        <div className={h.actions}><DemoButton source="closing" /><TrialLink source="closing-trial" /></div>
      </div>
    </section>
  );
}

function Notes() {
  return (
    <section className={h.notes} aria-label="Sources">
      <ol>{HOME_NOTES.map((note, index) => <li key={note} id={`note-${index + 1}`}>{note}</li>)}</ol>
    </section>
  );
}

export default function HomePage({ structuredData }: { structuredData?: ReactNode }) {
  const [leadModalSource, setLeadModalSource] = useState<string | null>(null);
  const isSetupLead = leadModalSource?.endsWith("-done-for-you") ?? false;
  useLiquidGlass();
  return (
    <OpenLeadModalContext.Provider value={setLeadModalSource}>
      <SiteShell onWhatsAppClick={() => setLeadModalSource("navbar")}>
        {structuredData}
        <main className={h.page}>
          <Hero />
          <Problem />
          <Overview />
          <Features />
          <Margin />
          <Proof />
          <Steps />
          <div className={h.pricingBand}><Pricing sourceNote={3} /></div>
          <Faq />
          <Journal />
          <Closing />
          <Notes />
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
