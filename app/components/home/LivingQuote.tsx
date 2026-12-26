import { useId, useMemo, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { euro, type DemoJobOption, type DemoQuote } from "./demo";
import { useScene } from "./useScene";
import { SarahAvatar } from "./SarahAvatar";
import { SIGNATURE } from "./signature";
import { useDepth } from "./useDepth";
import s from "./LivingQuote.module.css";

const WORD_TICKS = 24;
/** Dictée, puis une ligne après l'autre, le total, l'envoi et la signature. */
const TIMING = [...Array<number>(WORD_TICKS).fill(85), 420, 520, 520, 520, 700, 1300, 1400];

/** Vous parlez à Sarah, le devis s'écrit, part et revient signé. Un exemple : rien n'est envoyé. */
export function LivingQuote({ jobs, initialQuote }: { jobs: readonly DemoJobOption[]; initialQuote: DemoQuote }) {
  const [index, setIndex] = useState(() => Math.max(0, jobs.findIndex((job) => job.quote === initialQuote)));
  const { ref, step, replay } = useScene(TIMING);
  const descriptionId = useId();
  const depth = useDepth<HTMLDivElement>();
  const selected = jobs[index];
  const quote = selected.quote;
  // Espace insécable avant la ponctuation double : jamais de « : » en tête de ligne.
  const spoken = (quote.spoken ?? quote.prompt).replace(/ ([:;!?])/g, "\u00a0$1");

  const done = step === Infinity;
  const listening = step < WORD_TICKS;
  const typed = listening ? spoken.slice(0, Math.ceil((spoken.length * (step + 1)) / WORD_TICKS)) : spoken;
  const count = done ? quote.lines.length : Math.max(0, Math.min(quote.lines.length, step - WORD_TICKS + 1));
  const totalShown = done || step >= WORD_TICKS + quote.lines.length;
  const sent = done || step >= WORD_TICKS + quote.lines.length + 1;
  const signed = done || step >= WORD_TICKS + quote.lines.length + 2;
  const writing = !listening && !totalShown ? count - 1 : -1;
  const running = useMemo(() => quote.lines.reduce((sum, line, i) => (i < count ? sum + line.amount : sum), 0), [quote, count]);
  const total = totalShown ? quote.total : running;

  const state = signed ? "Signé" : sent ? "Envoyé" : listening ? "Vous parlez" : "Brouillon";
  const announcement = done ? "Démo terminée. Devis signé, sans envoi réel."
    : listening ? state : `Ligne ${count} sur ${quote.lines.length}. Total ${euro(total)}.`;

  return (
    <div ref={(node) => { ref.current = node; depth.current = node; }} className={s.stage} role="group" aria-label="Démonstration locale du devis" aria-describedby={descriptionId}>
      <div className={s.voice}>
        <p className={s.who} aria-hidden="true">
          <SarahAvatar state={listening ? "listening" : totalShown ? "idle" : "thinking"} size={64} />
          <span>Sarah<small>{listening ? "vous écoute" : totalShown ? "a chiffré" : "chiffre"}</small></span>
        </p>
        <p className={s.spoken} aria-hidden="true">{typed}<span>{spoken.slice(typed.length)}</span></p>
        <button type="button" className={s.next} onClick={() => { setIndex((index + 1) % jobs.length); replay(); }}>
          Un autre chantier<ArrowRight aria-hidden="true" />
        </button>
      </div>

      <article className={s.sheet} data-signed={signed || undefined} aria-hidden="true">
        <header>
          <p>{quote.client}<small>Devis DEV-2026-001, exemple</small></p>
          <span className={s.state} data-state={signed ? "signed" : sent ? "sent" : undefined}>{(sent || signed) && <Check />}{state}</span>
        </header>
        <ul>
          {quote.lines.map((line, i) => (
            <li key={`${selected.id}-${line.label}`} data-written={i < count || undefined} data-writing={i === writing || undefined}>
              <span>{line.short ?? line.label}<small>{line.detail}</small></span>
              <b>{euro(line.amount)}</b>
              {i === writing && <i className={s.cursor}>Sarah</i>}
            </li>
          ))}
        </ul>
        <footer>
          <div>
            <span>{quote.totalLabel}</span>
            <strong>{euro(total)}</strong>
          </div>
          <svg viewBox="0 0 172 46" data-signed={signed || undefined}><path d={SIGNATURE} pathLength={1} /></svg>
        </footer>
      </article>

      <div id={descriptionId} className="sr-only" data-lire>
        <p>Exemple, rien n’est envoyé. {quote.client}, {quote.title}. {spoken}</p>
        <ul>{quote.lines.map((line) => <li key={line.label}>{line.label}, {line.detail}, {euro(line.amount)}</li>)}</ul>
        <p>{quote.totalLabel} : {euro(quote.total)}.</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-lire>{announcement}</p>
    </div>
  );
}
