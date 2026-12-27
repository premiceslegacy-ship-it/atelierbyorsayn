import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { euro, type DemoJobOption, type DemoQuote } from "./demo";
import { useScene } from "./useScene";
import { SarahAvatar } from "./SarahAvatar";
import { CatalogFeed } from "./CatalogFeed";
import s from "./LivingQuote.module.css";

const WORD_TICKS = 24;
/** La dictée s'arrête au brouillon. Seule une action du visiteur simule l'envoi. */
const TIMING = [...Array<number>(WORD_TICKS).fill(85), 520, 520, 520];

export function LivingQuote({ jobs, measuredQuote }: { jobs: readonly DemoJobOption[]; measuredQuote?: DemoQuote }) {
  const [index, setIndex] = useState(0);
  const [sent, setSent] = useState(false);
  const { ref, step, replay } = useScene(TIMING);
  const descriptionId = useId();
  const selected = jobs[index];
  const measured = index === 0 && measuredQuote;
  const quote = measured || selected.quote;
  // Espace insécable avant la ponctuation double : jamais de « : » en tête de ligne.
  const spoken = (quote.spoken ?? quote.prompt).replace(/ ([:;!?])/g, "\u00a0$1");

  const done = step === Infinity;
  const listening = step < WORD_TICKS;
  const typed = listening ? spoken.slice(0, Math.ceil((spoken.length * (step + 1)) / WORD_TICKS)) : spoken;
  const count = done ? quote.lines.length : Math.max(0, Math.min(quote.lines.length, step - WORD_TICKS + 1));
  const totalShown = done || step >= WORD_TICKS + quote.lines.length;
  const writing = !listening && !totalShown ? count - 1 : -1;
  const label = totalShown ? quote.totalLabel : "Sous-total HT";
  const total = totalShown ? quote.total : quote.lines.reduce((sum, line, i) => (i < count ? sum + line.amount : sum), 0);
  const state = sent ? "Envoyé" : listening ? "Vous parlez" : "Brouillon";
  const announcement = sent ? "Envoi simulé. Aucun devis envoyé."
    : listening ? state : `${state}. ${label} : ${euro(total)}.`;

  return (
    <div ref={ref} className={s.stage} role="group" aria-label="Démonstration locale du devis" aria-describedby={descriptionId}>
      <div className={s.voice}>
        {measuredQuote && <CatalogFeed />}
        <div className={measuredQuote ? s.dictation : undefined}>
          <p className={s.who} aria-hidden="true">
            <SarahAvatar state={listening ? "listening" : totalShown ? "idle" : "thinking"} size={measuredQuote ? 48 : 64} />
            <span>Sarah<small>{listening ? "vous écoute" : totalShown ? "a chiffré" : "chiffre"}</small></span>
          </p>
          <p className={s.spoken} aria-hidden="true">{typed}<span>{spoken.slice(typed.length)}</span></p>
          <button type="button" className={s.next} onClick={() => { setSent(false); setIndex((index + 1) % jobs.length); replay(); }}>
            Un autre chantier<ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <article className={s.sheet}>
        <header>
          <p>{quote.client}<small>DEV-2026-{String(index + 1).padStart(3, "0")}</small></p>
          <span className={s.state} data-state={sent ? "sent" : undefined}>{state}</span>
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
            <span>{label}</span>
            <strong>{euro(total)}</strong>
          </div>
          {totalShown && quote.totalLabel === "Total TTC" && <span>TVA 10 %<br />{euro(quote.total - quote.section)}</span>}
        </footer>
        {measured ? <a className={s.review} href="#chiffrer">Vérifier les mesures</a> : (
          <button type="button" className={s.review} disabled={!totalShown || sent} onClick={() => setSent(true)}>
            {sent ? "Envoi simulé" : "Vérifier et envoyer"}
          </button>
        )}
        {!measured && <small className="sr-only">Démonstration sans envoi réel</small>}
      </article>

      <p id={descriptionId} className="sr-only" data-lire>{measuredQuote && "Sarah utilise vos prix du catalogue. "}{quote.title}. {spoken}</p>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-lire>{announcement}</p>
    </div>
  );
}
