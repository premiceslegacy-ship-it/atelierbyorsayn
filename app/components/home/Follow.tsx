import { useState, type PointerEvent } from "react";
import { ArrowUp, Check } from "lucide-react";
import { Section } from "./Section";
import { SarahAvatar } from "./SarahAvatar";
import { useDepth } from "./useDepth";
import s from "./Follow.module.css";

/** Deux journées de 8 h par personne à 24 € de l'heure. */
const LABOUR = 32 * 24;
const TICKS = 48;
const eur = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const pct = new Intl.NumberFormat("fr-FR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
const WEEK = [
  { day: "LUN.", date: "28", task: "Dépose", who: ["julien", "marc"], start: 0 },
  { day: "MAR.", date: "29", task: "Douche", who: ["marc"], start: 1 },
  { day: "MER.", date: "30", task: "Faïence", who: ["julien"], start: 0 },
] as const;
const HOURS = [{ id: "julien", name: "Julien" }, { id: "marc", name: "Marc" }] as const;
/** Les initiales en rond, comme dans l'app : aucun portrait inventé. */
const TEAM = { julien: "JD", marc: "MD" } as const;

function Initials({ id }: { id: keyof typeof TEAM }) {
  return <span className={s.initials} data-person={id} aria-label={id === "marc" ? "Marc" : "Julien"} role="img">{TEAM[id]}</span>;
}

/** Le liseré d’ambre suit le pointeur d’une carte à l’autre, sur ce bento seulement. */
function light(event: PointerEvent<HTMLDivElement>) {
  for (const card of event.currentTarget.children as HTMLCollectionOf<HTMLElement>) {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - box.left}px`);
    card.style.setProperty("--y", `${event.clientY - box.top}px`);
  }
}

/** Exemple distinct : la montre affiche un rappel, et non une application Atelier. */
function OnSite() {
  return (
    <article className={`${s.card} ${s.onsite}`}>
      <h3>Autre chantier, à Nantes. <span>Les tâches du jour en poche.</span></h3>
      <div className={s.devices}>
        <img className={s.phone} src="/images/home/iphone-chantier-720.webp" width="720" height="1472" loading="lazy" decoding="async"
          alt="Atelier sur iPhone : le chantier d'exemple Peinture du salon à Nantes, avancé à 33 %, avec son budget et ses travaux." />
        <figure className={s.watch}>
          <img src="/images/home/watch-meteo-440.webp" width="440" height="667" loading="lazy" decoding="async" alt="" />
          <figcaption><small>Rappel · 8:09</small><b>Préparer les murs</b>Maison Lafitte</figcaption>
        </figure>
      </div>
    </article>
  );
}

/** La marge en cadran de traits : on tire les achats, les traits répondent. La cible de 30 % est marquée. */
function Margin({ budget }: { budget: number }) {
  const [bought, setBought] = useState(2600);
  const ratio = (budget - bought - LABOUR) / budget;
  const lit = Math.round(Math.max(0, ratio) * 2 * TICKS);
  const below = ratio < 0.3;
  return (
    <article className={`${s.card} ${s.margin}`} data-below={below || undefined}>
      <h3>La marge chez Sophie Martin, <span>achats et heures déduits.</span></h3>
      <img className={s.proof} src="/images/home/jours.webp" width="1200" height="723" loading="lazy" decoding="async" alt="Trois gobelets marqués mercredi, jeudi et vendredi à côté d’une étiquette de 1 080 € : exemple de temps passé oublié au devis." />
      <div className={s.glass}>
      <div className={s.dial}>
        <svg viewBox="0 0 220 130" aria-hidden="true">
          {Array.from({ length: TICKS + 1 }, (_, i) => {
            const angle = Math.PI - (Math.PI * i) / TICKS;
            const target = i === Math.round(TICKS * 0.6);
            const inner = target ? 76 : 84;
            const [dx, dy] = [Math.cos(angle), Math.sin(angle)].map((v) => Math.round(v * 1000) / 1000);
            return <line key={i} x1={110 + inner * dx} y1={116 - inner * dy} x2={110 + 104 * dx} y2={116 - 104 * dy} data-lit={i <= lit || undefined} data-target={target || undefined} />;
          })}
        </svg>
        <p role="status">{pct.format(ratio)}<small>{below ? "sous la cible de 30 %" : "cible de 30 % tenue"}</small></p>
      </div>
      <label className={s.slider}>
        <span>Achats<output>{eur.format(bought)}</output></span>
        <input type="range" min={1500} max={3600} step={50} value={bought} onChange={(event) => setBought(Number(event.target.value))} />
      </label>
      </div>
    </article>
  );
}

function Relance() {
  const [sent, setSent] = useState(false);
  return (
    <article className={`${s.card} ${s.relance}`}>
      <h3>Sarah prépare la relance, <span>vous l’envoyez.</span></h3>
      <img className={s.queue} src="/images/home/plan-suivi.webp" width="1236" height="352" loading="lazy" decoding="async" alt="Suivi prioritaire dans Atelier : les devis D-003 de Studio Millet, 3 124 €, et D-004 d’Atelier Lenoir, 4 411 €, sont sans réponse." />
      <div className={s.draft}>
        <SarahAvatar state={sent ? "idle" : "thinking"} size={48} />
        <p><small>Autre exemple · 31 décembre<br />À Studio Millet, devis D-003</small>Bonjour, avez-vous pu regarder le devis du 26 décembre ?</p>
      </div>
      <button type="button" onClick={() => setSent(!sent)} data-sent={sent || undefined}>
        {sent ? <Check aria-hidden="true" /> : <ArrowUp aria-hidden="true" />}{sent ? "Envoyée (exemple)" : "Envoyer la relance"}
      </button>
    </article>
  );
}

/** La semaine comme dans Calendrier : une colonne par jour, un bloc par tâche, les visages de l'équipe. */
function Planning() {
  return (
    <article className={`${s.card} ${s.planning}`}>
      <h3>Chez Sophie Martin, <span>du 28 au 30 décembre.</span></h3>
      <ol>
        {WEEK.map((entry) => (
          <li key={entry.date}>
            <p className={s.day}><b>{entry.day}</b><strong>{entry.date}</strong></p>
            <div className={s.lane}>
              <p className={s.event} data-start={entry.start}>
                <span>{entry.task}</span>
                <small>8 h</small>
                <span className={s.faces}>{entry.who.map((id) => <Initials key={id} id={id} />)}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

function Hours() {
  return (
    <article className={`${s.card} ${s.hours}`}>
      <h3>Chaque heure pointée, <span>rangée sur son chantier.</span></h3>
      <p className={s.total}>32 h<small>Sophie Martin · 28 au 30 décembre</small></p>
      <ul>
        {HOURS.map((person) => (
          <li key={person.id}>
            <Initials id={person.id} />
            <span>{person.name}</span>
            <i aria-hidden="true" />
            <b>16 h</b>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Follow({ budget }: { budget: number }) {
  const depth = useDepth<HTMLDivElement>();
  return (
    <Section id="suivre" title={<>Après la signature, <span>chaque chantier reste sous vos yeux.</span></>}>
      <div ref={depth} className={s.grid} onPointerMove={light}>
        <OnSite />
        <Margin budget={budget} />
        <Relance />
        <Planning />
        <Hours />
      </div>
    </Section>
  );
}
