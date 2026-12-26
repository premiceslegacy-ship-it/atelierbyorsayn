import { Check } from "lucide-react";
import { euro, MARTIN_QUOTE, type DemoQuote } from "./demo";
import { useScene } from "./useScene";
import s from "./AppUI.module.css";

// Maison Martin, onglet Argent : 1 800 € de matériaux, 800 € de sous-traitance,
// puis les 16 h pointées par Julien et Marc (384 €).
const BUDGET = MARTIN_QUOTE.section;
const INITIAL_COST = 1800 + 800;
const LABOUR = 384;
const TICKS = 12;
const COST_TIMING = [1100, ...Array<number>(TICKS).fill(60)];
const amount = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const rate = new Intl.NumberFormat("fr-FR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function MarginFocusContent() {
  const { ref, step } = useScene(COST_TIMING);
  const cost = INITIAL_COST + LABOUR * (Math.min(step, TICKS) / TICKS);
  const margin = BUDGET - cost;
  const ratio = margin / BUDGET;
  const below = ratio < .3;
  return (
    <div ref={ref} className={`${s.screen} ${s.marginFocus}`} aria-hidden="true">
      <div className={s.marginFocusHead}><b>Salle de bain · Maison Martin</b><em>Argent</em></div>
      <div className={s.marginFocusBody}>
        <div className={s.marginFocusCard}>
          <small>Marge sur budget</small>
          <strong>{rate.format(ratio)}</strong>
          <em>{amount.format(margin)}</em>
        </div>
        <div className={s.marginFocusStats}>
          <div><small>Coûts HT</small><b>{amount.format(cost)}</b></div>
          <div><small>Budget HT</small><b>{amount.format(BUDGET)}</b></div>
        </div>
      </div>
      <div className={s.expense} data-added={step > 0}>
        <span>Main-d’œuvre · 16 h</span><b>+ {amount.format(LABOUR)}</b>
      </div>
      <div className={s.marginTarget}>
        <span>Marge cible <b>30 %</b></span>
        <span className={s.gauge}><i style={{ transform: `scaleX(${ratio})` }} /></span>
      </div>
      <p className={s.alert} data-below={below}>{rate.format(ratio)}, {below ? "sous" : "au-dessus de"} votre cible.</p>
    </div>
  );
}

type QuoteProps = { quote: DemoQuote; count: number; section: number; total: number; sent: boolean };

export function QuoteContent({ quote, count, section, total, sent }: QuoteProps) {
  return (
    <div className={`${s.screen} ${s.quote}`}>
      <small>DEV-2026-001 · {quote.client}</small>
      <p className={s.title}>{quote.title}</p>
      <div className={s.subtotal}><span>Section 1</span><b>{euro(section)}</b></div>
      <div className={s.group}>
        {quote.lines.map((line, index) => (
          <div key={line.label} className={s.row} data-pending={index >= count}>
            <span>{line.short ?? line.label}<small>{line.detail}</small></span><b>{euro(line.amount)}</b>
          </div>
        ))}
      </div>
      <div className={s.totalBar}>
        <span><small>{quote.totalLabel}</small><strong>{euro(total)}</strong></span>
        <em data-sent={sent}>{sent && <Check size={16} />}{sent ? "Envoyé" : "Brouillon"}</em>
      </div>
    </div>
  );
}

/** Gros plan sur la fiche chantier, sans les onglets hors du geste. */
export function PhoneChantier({ done, photo }: { done: boolean; photo: boolean }) {
  const progress = done ? 67 : 33;
  return (
    <div className={`${s.screen} ${s.phone}`}>
      <div className={s.status}><b>9:41</b><i /></div>
      <p className={s.title}>Maison Martin</p>
      <small>Salle de bain · Lyon</small>
      <div className={s.progressCard}>
        <div className={s.progressTop}>
          <span className={s.ring}>
            <svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.5" /><circle cx="18" cy="18" r="15.5" pathLength="100" strokeDasharray={`${progress} 100`} /></svg>
            <b>{progress} %</b>
          </span>
          <span><small>Travaux</small><strong>{done ? "2 sur 3 terminés" : "1 sur 3 terminé"}</strong></span>
        </div>
        <div className={s.progressStats}>
          <span><small>Budget HT</small><b>4 250 €</b></span>
          <span><small>Heures</small><b>16 h</b></span>
          <span><small>Photos</small><b>{photo ? 7 : 6}</b></span>
        </div>
      </div>
      <div className={s.group}>
        <div className={s.task}><i><Check /></i>Préparer le chantier</div>
        <div className={s.task}><i>{done && <Check />}</i>Poser les réseaux d’eau</div>
      </div>
    </div>
  );
}
