import { useId, useMemo, useState } from "react";
import { Check, Mic } from "lucide-react";
import { euro, type DemoJobOption, type DemoQuote } from "./demo";
import { useScene } from "./useScene";
import { Sky } from "./Sky";
import s from "./LivingQuote.module.css";

const WORD_TICKS = 24;
/** Dictée, puis une ligne après l'autre, le total, l'envoi et la signature. */
const TIMING = [...Array<number>(WORD_TICKS).fill(85), 420, 520, 520, 520, 700, 1300, 1400];

/** Un seul cadre : la lumière du chantier, la dictée, et le devis qui s'écrit. Un exemple : rien n'est envoyé. */
export function LivingQuote({ jobs, initialQuote }: { jobs: readonly DemoJobOption[]; initialQuote: DemoQuote }) {
  const [selected, setSelected] = useState(() => jobs.find((job) => job.quote === initialQuote) ?? jobs[0]);
  const { ref, step, replay } = useScene(TIMING);
  const descriptionId = useId();
  const quote = selected.quote;
  const spoken = quote.spoken ?? quote.prompt;

  const done = step === Infinity;
  const listening = step < WORD_TICKS;
  const typed = listening ? spoken.slice(0, Math.ceil((spoken.length * (step + 1)) / WORD_TICKS)) : spoken;
  const count = done ? quote.lines.length : Math.max(0, Math.min(quote.lines.length, step - WORD_TICKS + 1));
  const totalShown = done || step >= WORD_TICKS + quote.lines.length;
  const sent = done || step >= WORD_TICKS + quote.lines.length + 1;
  const signed = done || step >= WORD_TICKS + quote.lines.length + 2;
  const running = useMemo(() => quote.lines.reduce((sum, line, index) => (index < count ? sum + line.amount : sum), 0), [quote, count]);
  const total = totalShown ? quote.total : running;

  const state = signed ? "Signé" : sent ? "Envoyé" : listening ? "Vous parlez" : "Brouillon";
  const announcement = done ? "Démo terminée. Devis signé, sans envoi réel."
    : listening ? state : `Ligne ${count} sur ${quote.lines.length}. Total ${euro(total)}.`;

  return (
    <div ref={ref} className={s.stage} role="group" aria-label="Démonstration locale du devis" aria-describedby={descriptionId}>
      <div className={s.frame} aria-hidden="true">
        <Sky horizon={0.46} />
        <div className={s.dictation} data-listening={listening || undefined}>
          <i><Mic /></i>
          <p>{typed}<span>{spoken.slice(typed.length)}</span></p>
        </div>
        <article className={s.sheet}>
          <header>
            <p>{quote.client}<small>Devis DEV-2026-001</small></p>
            <span className={s.state} data-state={signed ? "signed" : sent ? "sent" : undefined}>{(sent || signed) && <Check />}{state}</span>
          </header>
          <ul>
            {quote.lines.map((line, index) => (
              <li key={`${selected.id}-${line.label}`} data-written={index < count || undefined}>
                <span>{line.short ?? line.label}<small>{line.detail}</small></span>
                <b>{euro(line.amount)}</b>
              </li>
            ))}
          </ul>
          <footer>
            <span>{quote.totalLabel}</span>
            <strong>{euro(total)}</strong>
          </footer>
        </article>
      </div>

      <div className={s.choices} role="group" aria-label="Exemples de chantier">
        {jobs.map((job) => (
          <button key={job.id} type="button" aria-pressed={selected.id === job.id} onClick={() => { setSelected(job); replay(); }}>{job.label}</button>
        ))}
      </div>
      <div id={descriptionId} className="sr-only" data-lire>
        <p>Exemple, rien n’est envoyé. {quote.client}, {quote.title}. {spoken}</p>
        <ul>{quote.lines.map((line) => <li key={line.label}>{line.label}, {line.detail}, {euro(line.amount)}</li>)}</ul>
        <p>{quote.totalLabel} : {euro(quote.total)}.</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-lire>{announcement}</p>
    </div>
  );
}
