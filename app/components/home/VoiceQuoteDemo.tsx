import { useId, useState, type CSSProperties } from "react";
import { Mic, RotateCcw } from "lucide-react";
import { euro, type DemoJobOption, type DemoQuote } from "./demo";
import { QuoteContent } from "./AppUI";
import { useScene } from "./useScene";
import styles from "./VoiceQuoteDemo.module.css";

const DICTATION_STEPS = 12;
const TIMING = [...Array<number>(DICTATION_STEPS).fill(150), 550, 550, 720, 480];

export function VoiceQuoteDemo({ jobs, initialQuote }: { jobs: readonly DemoJobOption[]; initialQuote: DemoQuote }) {
  const [selected, setSelected] = useState(() => jobs.find((job) => job.quote === initialQuote) ?? jobs[0]);
  const { ref, step, replay } = useScene(TIMING);
  const descriptionId = useId();
  const quote = selected.quote;
  const text = quote.spoken ?? quote.prompt;
  const listening = step < DICTATION_STEPS;
  const sent = step === Infinity;
  const count = Math.min(quote.lines.length, Math.max(0, step - DICTATION_STEPS + 1));
  const section = quote.lines.reduce((sum, line, index) => index < count ? sum + line.amount : sum, 0);
  const total = count === quote.lines.length ? quote.total : Math.round(section * quote.total / quote.section * 100) / 100;
  const sending = !sent && step >= DICTATION_STEPS + quote.lines.length;
  const status = sent ? "Envoyé" : listening ? "Dictée simulée" : sending ? "Envoi simulé" : "Le devis se rédige";
  const announcement = sent ? "Démo terminée. Envoyé, sans envoi réel." : listening || sending ? status
    : `Ligne ${count} sur ${quote.lines.length}. Total ${euro(total)}.`;

  return (
    <div ref={ref} className={styles.demo} role="group" aria-label="Démonstration locale du devis" aria-describedby={descriptionId}>
      <div className={styles.demoTop}>
        <span className={styles.status} aria-hidden="true"><i className={sent ? styles.statusDone : undefined} />{status}</span>
        <div className={`${styles.wave} ${listening ? styles.waveActive : ""}`} aria-hidden="true">
          {Array.from({ length: 19 }, (_, index) => <i key={index} style={{ "--bar": `${26 + ((index * 29) % 62)}%`, "--delay": `${index * 34}ms` } as CSSProperties} />)}
        </div>
        <button className={styles.play} type="button" onClick={replay}>
          {sent ? <Mic aria-hidden="true" /> : <RotateCcw aria-hidden="true" />}Rejouer la démo
        </button>
      </div>
      <div className={styles.jobChoices} role="group" aria-label="Exemples de chantier">
        {jobs.map((job) => (
          <button key={job.id} type="button" aria-pressed={selected.id === job.id} onClick={() => { setSelected(job); replay(); }}>{job.label}</button>
        ))}
      </div>
      <div className={styles.transcript} data-utile="fait" aria-hidden="true">
        <p>{text}</p>
        <p>{listening ? text.slice(0, Math.ceil(text.length * (step + 1) / DICTATION_STEPS)) : text}</p>
      </div>
      <div className={styles.screenFrame} aria-hidden="true">
        <QuoteContent quote={quote} count={count} section={section} total={total} sent={sent} />
      </div>
      <p className={styles.disclosure}>Exemple. Rien n’est envoyé.</p>
      <div id={descriptionId} className="sr-only" data-lire>
        <p>{quote.client}, {quote.title}. {text}</p>
        <ul>{quote.lines.map((line) => <li key={line.label}>{line.label}, {line.detail}, {euro(line.amount)}</li>)}</ul>
        <p>{quote.totalLabel} : {euro(quote.total)}.</p>
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-lire>{announcement}</p>
    </div>
  );
}
