import type { ReactNode } from "react";
import { Check, Clock, Eye, FileSpreadsheet, FileText, Inbox, Mic, Split } from "lucide-react";
import { PhoneChantier } from "./AppUI";
import { useScene } from "./useScene";
import s from "./Scenes.module.css";
import { Glass } from "./Glass";
import { euro, MARTIN_QUOTE, type DemoQuote } from "./demo";

/*
 * Scènes composées des cartes de fonctions. Chaque scène reprend des
 * fragments de l'app (mêmes libellés, mêmes montants, mêmes styles que le
 * code d'Atelier) et les met en relation : une entrée, un lien, un résultat.
 */

const FACES = {
  julien: "/images/people/julien-96.webp",
  marc: "/images/people/marc-96.webp",
  sophie: "/images/people/sophie-96.webp",
};

/** Notification en verre liquide : icône ou visage, titre, ligne de détail. */
function Notif({ className, icon, title, text, time }: { className: string; icon: string; title: string; text: ReactNode; time?: string }) {
  return <Glass className={`${s.notif} ${className}`} icon={icon} round={icon.includes("/people/")} title={title} text={text} time={time} />;
}

const APP_ICON = "/icon_meta-48.png";

/** Dictée à Sarah, reliée par le catalogue au brouillon du devis. */
export function DictationScene({ quote = MARTIN_QUOTE }: { quote?: DemoQuote }) {
  return (
    <div className={`${s.panel} ${s.tWarm}`} aria-hidden="true">
      <svg className={`${s.wires} ${s.dictWires}`} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className={s.wire} d="M23 66 C 23 80, 40 78, 53 74" />
      </svg>
      <div className={`${s.card} ${s.dark} ${s.voice}`}>
        <div className={s.voiceHead}><span className={s.sarahFace}><img src="/sarah-avatar-144.webp" alt="" width="144" height="144" /><i className={s.mic}><Mic /></i></span><span><b>Sarah</b><small>Vous parlez…</small></span></div>
        <div className={s.wave}>{Array.from({ length: 22 }, (_, i) => <span key={i} style={{ height: `${28 + ((i * 37) % 60)}%` }} />)}</div>
        <p className={s.bubble}>{quote.spoken ?? quote.prompt}</p>
      </div>
      <span className={`${s.pill} ${s.dark} ${s.catalogPill}`}><Inbox />Vos prix du catalogue</span>
      <span className={`${s.pill} ${s.micPill}`}><Mic />Dicté à Sarah, avec vos prix</span>
      <div className={`${s.card} ${s.ring} ${s.quote}`}>
        <div className={s.quoteHead}><span><b>DEV-2026-001</b><small>{quote.client}</small></span><em className={s.chip}>Brouillon</em></div>
        <ul className={s.lines}>
          {quote.lines.map((line) => <li key={line.label}><i className={s.ok}><Check /></i><span>{line.short ?? line.label}</span><b>{euro(line.amount)}</b></li>)}
        </ul>
        <div className={s.total}><span>{quote.totalLabel}</span><strong>{euro(quote.total)}</strong></div>
        <span className={s.button}>Ouvrir le devis</span>
      </div>
    </div>
  );
}

const POCKET_TIMING = [900, 1250];

export function PocketScene() {
  const { ref, step } = useScene(POCKET_TIMING);
  const photo = step > 1;
  return (
    <div ref={ref} className={s.pocket} aria-hidden="true">
      <div className={s.phone}>
        <PhoneChantier done={step > 0} photo={photo} />
        <div className={s.notification} data-visible={step === 1}>
          <img src={FACES.marc} width="40" height="40" alt="" />
          <span><b>Marc Dubois</b><small>Réseaux d’eau terminés</small></span>
        </div>
        <div className={s.notification} data-visible={photo}>
          <img src={APP_ICON} width="40" height="40" alt="" />
          <span><b>Photo ajoutée</b><small>Marc Dubois · Salle de bain</small></span>
        </div>
      </div>
    </div>
  );
}

/** Deux personnes reliées au créneau qui les attend. */
export function TeamScene() {
  return (
    <div className={`${s.panel} ${s.tCream}`} aria-hidden="true">
      <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className={s.wire} d="M24 27 C 24 46, 50 40, 50 58" />
        <path className={s.wire} d="M76 27 C 76 46, 50 40, 50 58" />
      </svg>
      <div className={`${s.person} ${s.personLeft}`}><img src={FACES.julien} alt="" width="96" height="96" /><small>Julien</small></div>
      <div className={`${s.person} ${s.personRight}`}><img src={FACES.marc} alt="" width="96" height="96" /><small>Marc</small></div>
      <span className={`${s.pill} ${s.dark} ${s.assignPill}`}>Assignés</span>
      <Notif className={s.slot} icon={APP_ICON} title="Pose des réseaux" text="Mardi 08:00 - Salle de bain" />
    </div>
  );
}

/** Les heures de la semaine, rangées sur le chantier. */
export function HoursScene() {
  return (
    <div className={`${s.panel} ${s.grid} ${s.tCool}`} aria-hidden="true">
      <span className={`${s.pill} ${s.clockPill}`}><Clock />2 pointages</span>
      <div className={`${s.card} ${s.dark} ${s.hours}`}>
        <small>Maison Martin - cette semaine</small>
        <strong>16 h</strong>
        <ul>
          <li><img src={FACES.julien} alt="" width="96" height="96" /><span>Julien</span><em><u style={{ width: "50%" }} /></em><b>8 h</b></li>
          <li><img src={FACES.marc} alt="" width="96" height="96" /><span>Marc</span><em><u style={{ width: "50%" }} /></em><b>8 h</b></li>
        </ul>
      </div>
    </div>
  );
}

/** Une facture fournisseur qui se partage entre deux chantiers. */
export function SplitScene() {
  return (
    <div className={`${s.panel} ${s.diag} ${s.tWarm}`} aria-hidden="true">
      <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className={s.wire} d="M50 27 L 50 37" />
        <path className={s.wire} d="M43 42 C 4 42, 4 57, 8 57" />
        <path className={s.wire} d="M43 42 C 2 42, 2 79, 8 79" />
      </svg>
      <div className={`${s.card} ${s.stack} ${s.invoice}`}><i className={s.iconSoft}><FileText /></i><span><b>Plomberie Rhône</b><small>PR-2026-185</small></span><strong>1 000 €</strong></div>
      <span className={`${s.pill} ${s.dark} ${s.splitPill}`}><Split />Répartie</span>
      <Notif className={s.shareOne} icon={APP_ICON} title="600 € affectés" text="Cuisine - Leroy" />
      <Notif className={s.shareTwo} icon={APP_ICON} title="400 € affectés" text="Salle de bain - Martin" />
    </div>
  );
}

const CATALOG = [
  { label: "Faïence murale, pose collée", unit: "m²", price: "110,00 €" },
  { label: "Receveur extra-plat 90 × 120", unit: "u", price: "690,00 €" },
];

/** Étape 1 : vos fichiers de prix deviennent le catalogue. */
export function ImportScene() {
  return (
    <div className={`${s.panel} ${s.tCool}`} aria-hidden="true">
      <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className={s.wire} d="M27 30 C 27 42, 50 40, 50 52" />
        <path className={s.wire} d="M73 30 C 73 42, 50 40, 50 52" />
      </svg>
      <span className={`${s.pill} ${s.fileLeft}`}><FileSpreadsheet />Tarifs.xlsx</span>
      <span className={`${s.pill} ${s.fileRight}`}><FileText />Anciens devis</span>
      <div className={`${s.card} ${s.stack} ${s.catalog}`}>
        {CATALOG.map((line) => <span key={line.label}><b>{line.label}</b><small>{line.unit}</small><em>{line.price}</em></span>)}
      </div>
    </div>
  );
}

/** Étape 2 : la prise en main en direct, réglage par réglage. */
export function SetupScene() {
  return (
    <div className={`${s.panel} ${s.rings} ${s.tCream}`} aria-hidden="true">
      <div className={`${s.card} ${s.stack} ${s.call}`}>
        <div className={s.callHead}><img src={APP_ICON} alt="" width="48" height="48" /><span><b>Prise en main</b><small>En direct - Morel Rénovation</small></span></div>
        <ul>
          <li><i className={s.ok}><Check /></i>Logo et mentions sur vos devis</li>
          <li><i className={s.ok}><Check /></i>Taux horaire et marge cible</li>
          <li><i className={s.todo} />Comptes de l’équipe</li>
        </ul>
      </div>
    </div>
  );
}

/** Étape 3 : relu par vous, envoyé au client. */
export function SentScene() {
  return (
    <div className={`${s.panel} ${s.grid} ${s.tWarm}`} aria-hidden="true">
      <svg className={s.wires} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path className={s.wire} d="M50 32 L 50 50" />
      </svg>
      <span className={`${s.pill} ${s.readPill}`}><Eye />Relu par vous</span>
      <Notif className={s.sent} icon={APP_ICON} title="Devis envoyé · autre exemple" text={`${MARTIN_QUOTE.client} · ${euro(MARTIN_QUOTE.total)} TTC`} />
    </div>
  );
}
