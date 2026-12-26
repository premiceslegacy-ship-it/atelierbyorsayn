import { useState } from "react";
import { Link } from "react-router";
import { ArrowUp, Check, Mic } from "lucide-react";
import { metiers } from "@legacy/data/metiers";
import { MARTIN_QUOTE, euro } from "./demo";
import { Section } from "./Section";
import { FolderIcon, PdfIcon } from "./FileIcons";
import s from "./Follow.module.css";

const BUDGET = MARTIN_QUOTE.section;
/** 16 h pointées par Julien et Marc. */
const LABOUR = 384;
const TICKS = 48;
const eur = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const pct = new Intl.NumberFormat("fr-FR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** La marge en cadran de traits : on tire les achats, les traits répondent. La cible de 30 % est marquée. */
function Margin() {
  const [bought, setBought] = useState(2600);
  const ratio = (BUDGET - bought - LABOUR) / BUDGET;
  const lit = Math.round(Math.max(0, ratio) * 2 * TICKS);
  const below = ratio < 0.3;
  return (
    <article className={`${s.card} ${s.margin}`} data-below={below || undefined}>
      <h3>Marge</h3>
      <div className={s.dial}>
        <svg viewBox="0 0 220 130" aria-hidden="true">
          {Array.from({ length: TICKS + 1 }, (_, i) => {
            const angle = Math.PI - (Math.PI * i) / TICKS;
            const target = i === Math.round(TICKS * 0.6);
            const inner = target ? 76 : 84;
            return <line key={i} x1={110 + inner * Math.cos(angle)} y1={116 - inner * Math.sin(angle)} x2={110 + 104 * Math.cos(angle)} y2={116 - 104 * Math.sin(angle)} data-lit={i <= lit || undefined} data-target={target || undefined} />;
          })}
        </svg>
        <p role="status">{pct.format(ratio)}<small>{below ? "sous 30 %" : "au-dessus de 30 %"}</small></p>
      </div>
      <label className={s.slider}>
        <span>Achats<output>{eur.format(bought)}</output></span>
        <input type="range" min={1800} max={3600} step={50} value={bought} onChange={(event) => setBought(Number(event.target.value))} />
      </label>
    </article>
  );
}

function Sarah() {
  const [sent, setSent] = useState(false);
  return (
    <article className={`${s.card} ${s.sarah}`}>
      <h3>Sarah</h3>
      <div className={s.draft}>
        <p>Bonjour Sophie, avez-vous pu regarder le devis DEV-2026-001 ?</p>
        <button type="button" onClick={() => setSent(!sent)} data-sent={sent || undefined}>
          {sent ? <Check aria-hidden="true" /> : <ArrowUp aria-hidden="true" />}{sent ? "Envoyée (exemple)" : "Envoyer la relance"}
        </button>
      </div>
      <div className={s.composer}>
        <span>Relance Sophie</span>
        <i aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <b key={i} style={{ height: `${30 + ((i * 47) % 70)}%`, animationDelay: `${i * 70}ms` }} />)}</i>
        <em aria-hidden="true"><Mic /></em>
      </div>
    </article>
  );
}

function Supplier() {
  return (
    <article className={`${s.card} ${s.supplier}`}>
      <h3>Factures fournisseurs</h3>
      <div className={s.flow} role="img" aria-label="La facture plomberie-rhone.pdf est répartie : 600 € HT sur la cuisine Martin, 400 € HT sur la salle de bain Martin.">
        <figure className={s.file}><PdfIcon /><figcaption>plomberie-rhone.pdf</figcaption></figure>
        <div className={s.folders}>
          <figure><FolderIcon /><figcaption>Cuisine<b>600 €</b></figcaption></figure>
          <figure><FolderIcon /><figcaption>Salle de bain<b>400 €</b></figcaption></figure>
        </div>
      </div>
    </article>
  );
}

function Planning() {
  const days = [
    { day: "LUN.", date: "7", task: "Préparation et relevé" },
    { day: "MAR.", date: "8", task: "Pose des réseaux" },
    { day: "MER.", date: "9", task: "Faïence" },
  ];
  return (
    <article className={`${s.card} ${s.planning}`}>
      <h3>Planning</h3>
      <ul>
        {days.map((entry, index) => (
          <li key={entry.date}>
            <span className={s.calendar} aria-hidden="true"><b>{entry.day}</b><strong>{entry.date}</strong></span>
            <p><span>{entry.task}</span><small>{index === 1 ? "Marc, 8 h" : "Julien et Marc, 8 h"}</small></p>
          </li>
        ))}
      </ul>
    </article>
  );
}

function EInvoice() {
  return (
    <article className={`${s.card} ${s.einvoice}`}>
      <h3>Factur-X</h3>
      <div className={s.invoice}>
        <PdfIcon large />
        <span className={s.badge}>Factur-X</span>
      </div>
      <p className={s.amount}>FAC-2026-014<b>{euro(MARTIN_QUOTE.total)}</b></p>
    </article>
  );
}

/** Sur place : l'app sur iPhone avec un chantier d'exemple, l'heure et la météo à la montre (Atelier n'a pas d'app Watch). */
function OnSite() {
  return (
    <article className={`${s.card} ${s.onsite}`}>
      <h3>Chantier</h3>
      <img className={s.phone} src="/images/home/iphone-chantier-720.webp" width="720" height="1472" loading="lazy" decoding="async"
        alt="Atelier sur iPhone : le chantier d'exemple Peinture du salon à Nantes, avancé à 33 %, avec son budget et ses travaux." />
      <img className={s.watch} src="/images/home/watch-meteo-440.webp" width="440" height="667" loading="lazy" decoding="async"
        alt="Apple Watch affichant 8:09 et la météo à Nantes : 8 degrés, éclaircies." />
    </article>
  );
}

export function Follow() {
  return (
    <Section name="Suivre" title={<>La marge, les heures, <span>les factures.</span></>}>
      <div className={s.grid}>
        <Margin />
        <Sarah />
        <OnSite />
        <Supplier />
        <Planning />
        <EInvoice />
      </div>
      <nav className={s.trades} aria-label="Atelier par métier">
        {metiers.map((metier) => <Link key={metier.slug} to={`/${metier.slug}`}>{metier.metier}</Link>)}
      </nav>
    </Section>
  );
}
