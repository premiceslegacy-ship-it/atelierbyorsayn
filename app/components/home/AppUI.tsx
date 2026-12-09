import type { CSSProperties, ReactNode } from "react";
import {
  AudioLines, Bell, ChartColumn, Check, ChevronLeft, ChevronRight, Clock, Ellipsis, FileText, Folder,
  House, Inbox, MapPin, MessageCircle, Mic, Paperclip, Plus, Search, Send, Settings, SlidersHorizontal, Users,
} from "lucide-react";
import s from "./AppUI.module.css";
import { euro, MARTIN_QUOTE, type DemoQuote } from "./demo";

/*
 * Écrans d'Atelier reproduits depuis le code de l'app (atelier/sarah-btp-perf-20261208) :
 * mêmes libellés, même disposition, mêmes jetons (fond 242 242 247, accent 255 159 28,
 * accent texte 176 93 0, Inter). Données : jeu de démonstration Morel Rénovation.
 * Chaque écran est dessiné à sa taille réelle (w × h) puis mis à l'échelle de son cadre :
 * 1 unité de conception = 100cqw / w, donc le texte reste net à toutes les largeurs.
 */

type ScreenProps = { w: number; h: number; className?: string; children: ReactNode };

export function Screen({ w, h, className, children }: ScreenProps) {
  return (
    <div className={`${s.screen} ${className ?? ""}`} style={{ "--w": w, "--h": h } as CSSProperties} aria-hidden="true">
      <div className={s.canvas}>{children}</div>
    </div>
  );
}

const NAV_MAIN = [
  { icon: House, label: "Aujourd’hui" },
  { icon: FileText, label: "Documents" },
  { icon: Folder, label: "Chantiers" },
  { icon: Users, label: "Clients" },
] as const;
const NAV_COMPANY = [
  { icon: Inbox, label: "Catalogue" },
  { icon: ChartColumn, label: "Rapports" },
  { icon: Settings, label: "Entretien" },
  { icon: Clock, label: "Heures" },
  { icon: Users, label: "Équipes" },
  { icon: SlidersHorizontal, label: "Réglages" },
] as const;

function Sidebar({ active }: { active: string }) {
  return (
    <aside className={s.sidebar}>
      <img className={s.sideLogo} src="/logo-atelier-noir.svg" alt="" width="706" height="80" />
      <div className={s.sideSearch}><Search /><span>Rechercher</span><kbd>⌘K / Ctrl K</kbd></div>
      <nav className={s.sideNav}>
        {NAV_MAIN.map(({ icon: Icon, label }) => <span key={label} className={label === active ? s.sideActive : undefined}><Icon />{label}</span>)}
        <small>Entreprise</small>
        {NAV_COMPANY.map(({ icon: Icon, label }) => <span key={label} className={label === active ? s.sideActive : undefined}><Icon />{label}</span>)}
      </nav>
      <div className={s.sideFoot}>
        <div className={s.sideCreate}><span><Plus />Créer</span><span><MessageCircle />Sarah</span></div>
        <span className={s.sideNotif}><Bell />Notifications<b>2</b></span>
        <div className={s.sideUser}><img className={s.face} src="/images/people/julien-96.webp" alt="" width="96" height="96" /><span>Julien Morel<small>Morel Rénovation</small></span></div>
      </div>
    </aside>
  );
}

/** Fenêtre complète de l'app sur ordinateur, 1280 × 800. */
export function AppWindow({ active, children }: { active: string; children: ReactNode }) {
  return <div className={s.window}><Sidebar active={active} /><main className={s.main}>{children}</main></div>;
}

/** Écran « Aujourd'hui » : le tableau de bord de Julien un mardi matin. */
export function TodayContent() {
  return (
    <div className={s.today}>
      <small className={s.overline}>Mardi 8 décembre</small>
      <p className={s.title}>2 points à suivre</p>
      <div className={s.ask}><Mic /><span>Demander ou rechercher</span><kbd>⌘K</kbd></div>
      <div className={s.todayGrid}>
        <div>
          <p className={s.groupLabel}>Suivi prioritaire</p>
          <div className={s.group}>
            <div className={s.row}><i className={s.avatar}>SM</i><span>Salle de bain - Maison Martin<small>Pose des réseaux - 08:00 - le 8 déc.</small></span><em className={s.chip}>Créneau</em></div>
            <div className={s.row}><i className={s.avatar}>SM</i><span>Salle de bain - Maison Martin<small>Marge sur budget à surveiller - 29,8 % - cible 30 %</small></span><em className={`${s.chip} ${s.chipRed}`}>Budget</em></div>
            <div className={s.row}><i className={s.avatar}>LB</i><span>Cuisine - Famille Leroy<small>Devis DEV-2026-004 envoyé il y a 6 jours</small></span><em className={`${s.chip} ${s.chipAmber}`}>Relance</em></div>
          </div>
          <p className={s.groupNote}>Touchez une ligne pour agir : relancer, encaisser ou ouvrir.</p>
          <p className={`${s.groupLabel} ${s.groupSpaced}`}>Aujourd’hui <b>Planning complet</b></p>
          <div className={s.group}>
            <div className={s.slot}><b>08:00</b><i /><span>Salle de bain - Maison Martin<small>Jusqu’à 12:00 - Pose des réseaux - 18 rue des Tilleuls, Lyon</small></span></div>
            <div className={s.slot}><b>13:30</b><i className={s.slotBlue} /><span>Cuisine - Famille Leroy<small>Jusqu’à 17:30 - Raccordements - 4 place Bellecour, Lyon</small></span></div>
          </div>
        </div>
        <div>
          <div className={s.month}><span><ChevronLeft /></span><b>Décembre 2026</b><span><ChevronRight /></span></div>
          <div className={s.card}><small>Facturé TTC</small><strong className={s.big}>12 480 €</strong><small>3 factures ce mois</small></div>
          <div className={s.cardPair}>
            <div className={s.card}><small>Devis en attente</small><strong>2</strong><small>8 925 € HT</small></div>
            <div className={s.card}><small>Chantiers en cours</small><strong>2</strong><small>Sur le terrain</small></div>
          </div>
          <div className={s.card}><div className={s.cardHead}><small>Ma semaine</small><em className={s.pill}>Résumé</em></div><p className={s.cardText}>Chantiers, devis, factures : un résumé en quelques secondes.</p></div>
        </div>
      </div>
    </div>
  );
}

function ChantierHeader() {
  return (
    <>
      <div className={s.topTabs}><span className={s.topTabActive}><Folder />Chantiers</span><span>Planning</span></div>
      <p className={s.back}><ChevronLeft />Chantiers</p>
      <div className={s.pageHead}>
        <div><small className={s.overline}>Lyon</small><p className={s.title}>Salle de bain - Maison Martin</p></div>
        <div className={s.headActions}><span className={s.more}><Ellipsis /></span><span className={s.cta}>Facturer</span></div>
      </div>
    </>
  );
}

function ProgressCard() {
  return (
    <div className={s.progressCard}>
      <div className={s.progressTop}>
        <span className={s.ring}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" /><circle cx="18" cy="18" r="15.5" pathLength="100" strokeDasharray="33 100" /></svg><b>33 %</b></span>
        <span><small>Prochaine étape - <em className={s.okChip}>En cours</em></small><strong>Poser les réseaux d’eau</strong><small>Assignée à Marc Dubois</small></span>
      </div>
      <div className={s.progressStats}><span><small>Budget HT</small><b>4 250 €</b></span><span><small>Heures</small><b>16h</b></span><span><small>Photos</small><b>6</b></span></div>
    </div>
  );
}

/** Fiche chantier, onglet Argent : la marge sur budget calculée depuis les coûts saisis. */
export function ChantierMoneyContent() {
  return (
    <div className={s.chantier}>
      <ChantierHeader />
      <div className={s.chantierGrid}>
        <div>
          <ProgressCard />
          <div className={s.clientCard}>
            <div className={s.row}><img className={s.face} src="/images/people/sophie-96.webp" alt="" width="96" height="96" /><span>Client<small>Voir la fiche client</small></span></div>
            <p className={s.address}><MapPin />18 rue des Tilleuls, 69007 Lyon</p>
            <div className={s.row}><span>Sophie Martin<small>sophie.martin@atelier.test</small></span></div>
            <div className={s.row}><span>Détails du chantier<small>8 déc. → 19 déc. 2026 - devis DEV-2026-001</small></span></div>
          </div>
        </div>
        <div>
          <div className={s.segments}><span>Travaux</span><span>Équipe</span><span className={s.segActive}>Argent</span><span>Photos</span></div>
          <div className={s.moneyGrid}>
            <div className={s.card}><small>Marge sur budget</small><strong>29,8 %</strong><em className={s.okChip}>1 266 €</em></div>
            <div className={s.card}><small>Facturé HT</small><strong>—</strong><small>Aucun règlement</small></div>
            <div className={s.card}><small>Coûts HT</small><strong>2 984 €</strong><small>16h de main-d’œuvre</small><i className={s.costBar} /></div>
            <div className={s.card}><small>Budget HT</small><strong>4 250 €</strong><small>Marge cible 30 % - modifier</small></div>
          </div>
          <p className={s.alert}>Les coûts saisis ramènent la marge sur budget à 29,8 %, sous votre cible de 30 %. Vérifiez les dépenses et le prix des travaux supplémentaires.</p>
          <p className={`${s.groupLabel} ${s.groupSpaced}`}>Coûts du chantier</p>
          <div className={s.group}>
            <div className={s.row}><span>Matériaux<small>3 factures de négoce</small></span><b>1 800 €</b></div>
            <div className={s.row}><span>Sous-traitance<small>Plomberie Rhône - PR-2026-185</small></span><b>800 €</b></div>
            <div className={s.row}><span>Main-d’œuvre<small>16 h - Julien Morel, Marc Dubois</small></span><b>384 €</b></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Devis DEV-2026-001 tel qu'il s'affiche avant l'envoi. */
export function QuoteContent({ quote = MARTIN_QUOTE }: { quote?: DemoQuote }) {
  return (
    <div className={s.quote}>
      <div className={s.topTabs}><span className={s.topTabActive}><FileText />Devis et factures</span><span>Contrats</span><span>Récurrentes</span></div>
      <p className={s.back}><ChevronLeft />Documents</p>
      <div className={s.pageHead}>
        <div><small className={s.overline}>{quote.title}</small><p className={s.title}>Devis DEV-2026-001</p></div>
        <div className={s.headActions}><em className={s.chip}>Brouillon</em><span className={s.more}><Ellipsis /></span></div>
      </div>
      <QuoteLines quote={quote} />
    </div>
  );
}

export function QuoteLines({ compact = false, quote = MARTIN_QUOTE }: { compact?: boolean; quote?: DemoQuote }) {
  return (
    <div className={compact ? s.quoteCompact : undefined}>
      {!compact && <>
        <p className={s.groupLabel}>Informations</p>
        <div className={s.group}>
          <div className={s.row}><span>Client</span><b className={s.soft}>{quote.client}</b></div>
          <div className={s.row}><span>Titre</span><b className={s.normal}>{quote.title}</b></div>
        </div>
      </>}
      <p className={`${s.groupLabel} ${s.groupSpaced} ${s.split}`}>Section 1 <b className={s.normal}>{euro(quote.section)}</b></p>
      <div className={s.group}>
        {quote.lines.map((line) => <div key={line.label} className={s.row}><span>{line.label}<small>{line.detail}</small></span><b className={s.normal}>{euro(line.amount)}</b></div>)}
      </div>
      <div className={s.totalBar}><span><small>{quote.totalLabel}</small><strong>{euro(quote.total)}</strong></span><span className={s.cta}>Envoyer le devis</span></div>
    </div>
  );
}

const WEEK = [
  { day: "LUN", date: 7, title: "Préparation et relevé", site: "Salle de bain - Maison Martin", dot: "green" },
  { day: "MAR", date: 8, title: "Pose des réseaux", site: "Salle de bain - Maison Martin", dot: "green", active: true },
  { day: "MER", date: 9, title: "Raccordements cuisine", site: "Cuisine - Famille Leroy", dot: "amber" },
  { day: "JEU", date: 10 },
  { day: "VEN", date: 11, title: "Faïence murale", site: "Salle de bain - Maison Martin", dot: "green" },
] as const;

/** Rangée de la semaine du planning, vue Semaine. */
export function PlanningWeek() {
  return (
    <div className={s.week}>
      {WEEK.map((day) => (
        <div key={day.day} className={`${s.day} ${"active" in day && day.active ? s.dayActive : ""}`}>
          <small>{day.day}</small><b>{day.date}</b>
          {"title" in day ? <span className={s.event}><small>08:00</small><strong>{day.title}</strong><small><i className={day.dot === "amber" ? s.dotAmber : s.dotGreen} />{day.site}</small></span> : <small className={s.free}>Libre</small>}
        </div>
      ))}
    </div>
  );
}

/** Écran Planning complet, pour la vue d'ensemble. */
export function PlanningContent() {
  return (
    <div className={s.planning}>
      <div className={s.topTabs}><span>Chantiers</span><span className={s.topTabActive}>Planning</span></div>
      <div className={s.pageHead}>
        <div><small className={s.overline}>7 déc. - 13 déc. 2026</small><p className={s.title}>Planning</p></div>
        <div className={s.headActions}><span className={s.more}><Ellipsis /></span><span className={s.cta}>Créneau</span></div>
      </div>
      <div className={s.segments}><span>Jour</span><span className={s.segActive}>Semaine</span><span>Liste</span><span>Tournée</span></div>
      <p className={s.groupNote}>4 créneaux - 16h prévues - Mardi est le jour le plus chargé</p>
      <PlanningWeek />
    </div>
  );
}

/** Feuille de Sarah ouverte sur une demande de devis dictée. */
export function SarahSheet() {
  return (
    <div className={s.sarah}>
      <header className={s.sarahHead}><span>Fermer</span><p>Sarah<small>Assistante de l’Atelier</small></p><span /></header>
      <div className={s.sarahContext}><img className={s.face} src="/sarah-avatar-144.webp" alt="" width="144" height="144" /><b>Devis</b><span><Mic />Parler</span></div>
      <div className={s.sarahThread}>
        <p className={s.userBubble}>Devis salle de bain pour Sophie Martin : dépose de la douche, receveur extra-plat avec paroi, faïence sur 12 m².</p>
        <div className={s.sarahBubble}>
          <p>Voici le brouillon avec vos prix du catalogue. 3 lignes, total 4 250,00 € HT.</p>
          <div className={s.draft}>
            <span><FileText /><b>DEV-2026-001</b><small>Sophie Martin - Brouillon</small></span>
            <strong>4 675,00 € TTC</strong>
          </div>
          <div className={s.draftActions}><span className={s.cta}>Ouvrir le devis</span><span className={s.ghost}>Modifier</span></div>
        </div>
      </div>
      <div className={s.sarahInput}><small>Votre demande</small><p>Ex. : quels devis relancer ?</p><div><span><Paperclip />Joindre</span><span><AudioLines />Dicter</span><span className={s.sendOff}><Send />Envoyer</span></div></div>
    </div>
  );
}

/** Fiche chantier sur téléphone, 390 × 844. */
export function PhoneChantier() {
  return (
    <div className={s.phone}>
      <div className={s.status}><b>9:41</b><span /></div>
      <div className={s.phoneBar}><Plus /><Search /><Bell /></div>
      <div className={s.topTabs}><span className={s.topTabActive}>Chantiers</span><span>Planning</span></div>
      <p className={s.back}><ChevronLeft />Chantiers</p>
      <small className={s.overline}>Lyon</small>
      <p className={s.title}>Salle de bain - Maison Martin</p>
      <div className={s.phoneActions}><span className={s.more}><Ellipsis /></span><span className={s.cta}>Facturer</span></div>
      <ProgressCard />
      <div className={s.segments}><span className={s.segActive}>Travaux</span><span>Équipe</span><span>Argent</span><span>Photos</span></div>
      <p className={s.groupLabel}>1 sur 3 terminée</p>
      <div className={s.group}>
        <div className={s.task}><i className={s.taskDone}><Check /></i><span><s>Préparer le chantier</s><small>Terminé - Marc Dubois</small></span></div>
        <div className={s.task}><i /><span>Poser les réseaux d’eau<small>À faire - Marc Dubois</small></span></div>
      </div>
      <nav className={s.tabBar}><span><House />Aujourd’hui</span><span><FileText />Documents</span><span className={s.tabActive}><Folder />Chantiers</span><span><Users />Clients</span><span><Inbox />Entreprise</span></nav>
    </div>
  );
}

/** Heures de la semaine par personne, écran Heures. */
export function HoursFragment() {
  return (
    <div className={s.hours}>
      <div className={s.segments}><span className={s.segActive}>Semaine</span><span>Mois</span><span>Personnalisé</span></div>
      <p className={s.groupNote}>16h - 2 personnes - 1 chantier - 2 pointages</p>
      <p className={s.groupLabel}>Par personne</p>
      <div className={s.group}>
        <div className={s.row}><img className={s.face} src="/images/people/julien-96.webp" alt="" width="96" height="96" /><span>Julien Morel<small>Salle de bain - Maison Martin</small></span><b className={s.normal}>8h<small>50 %</small></b></div>
        <div className={s.row}><img className={s.face} src="/images/people/marc-96.webp" alt="" width="96" height="96" /><span>Marc Dubois<small>Salle de bain - Maison Martin</small></span><b className={s.normal}>8h<small>50 %</small></b></div>
      </div>
    </div>
  );
}

/** Facture fournisseur répartie entre deux chantiers. */
export function AllocationFragment() {
  return (
    <div className={s.alloc}>
      <div className={s.invoice}><FileText /><span><b>Plomberie Rhône</b><small>PR-2026-185 - 3 déc.</small></span><strong>1 000,00 € HT</strong></div>
      <p className={s.groupLabel}>Répartition par chantier</p>
      <div className={s.group}>
        <div className={s.row}><span>Cuisine - Famille Leroy<small>Raccordements cuisine - TVA 20 %</small></span><b className={s.normal}>600,00 € HT</b></div>
        <div className={s.row}><span>Salle de bain - Maison Martin<small>Raccordements et appareils - TVA 20 %</small></span><b className={s.normal}>400,00 € HT</b></div>
      </div>
      <div className={s.split}><small>Total réparti</small><b>1 000,00 €</b></div>
    </div>
  );
}
