import { useState } from "react";
import { ArrowUp, Check, RotateCcw } from "lucide-react";
import { Section } from "./Section";
import { SarahAvatar } from "./SarahAvatar";
import s from "./Follow.module.css";

const TICKS = 48;
const eur = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const pct = new Intl.NumberFormat("fr-FR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 });
const WEEK = [
  { day: "LUN.", date: "28", task: "Dépose", who: ["julien", "marc"], start: 0 },
  { day: "MAR.", date: "29", task: "Douche", who: ["marc"], start: 1 },
  { day: "MER.", date: "30", task: "Faïence", who: ["julien"], start: 0 },
] as const;
type Day = typeof WEEK[number];
const SHIFT_HOURS = 8;
const WEEK_HOURS = WEEK.reduce((total, entry) => total + entry.who.length * SHIFT_HOURS, 0);
const LABOUR = WEEK_HOURS * 24;
const TEAM = {
  julien: { name: "Julien", initials: "JD" },
  marc: { name: "Marc", initials: "MD" },
};
const PEOPLE = ["julien", "marc"] as const;

function Initials({ id }: { id: keyof typeof TEAM }) {
  const { name, initials } = TEAM[id];
  return <span className={s.initials} data-person={id} aria-label={name} role="img">{initials}</span>;
}

/** Exemple distinct : la montre affiche un rappel, et non une application Atelier. */
function OnSite() {
  return (
    <article className={`${s.card} ${s.onsite}`}>
      <h3>Les tâches du jour, <span>en poche.</span></h3>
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
      <h3>Votre marge, <span>achats et heures déduits.</span></h3>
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
        <div className={s.slider}>
          <div><label htmlFor="achats-chantier">Achats</label><output htmlFor="achats-chantier">{eur.format(bought)}</output></div>
          <input id="achats-chantier" type="range" min={1500} max={3600} step={50} value={bought} aria-valuetext={eur.format(bought)} onChange={(event) => setBought(Number(event.target.value))} />
        </div>
      </div>
    </article>
  );
}

function Relance() {
  const [sent, setSent] = useState(false);
  return (
    <article className={`${s.card} ${s.relance}`}>
      <h3>Sarah prépare la relance, <span>vous l’envoyez.</span></h3>
      <div className={s.mail} data-sent={sent || undefined}>
        <div className={s.draft}>
          <div className={s.sender}>
            <SarahAvatar size={54} />
            <div><b>Sarah</b><small>À Studio Millet</small></div>
            <time>31 déc.</time>
          </div>
          <p>Bonjour, avez-vous pu regarder le devis du 26 décembre ?</p>
          <div className={s.attachment}>
            <img src="/images/home/ico-pdf-ambre.webp" width="249" height="320" loading="lazy" alt="" />
            <div><b>Devis D-003</b><small>3 124 €</small></div>
          </div>
        </div>
        <div className={s.pocket} aria-hidden="true" />
        <div className={s.actions}>
          <button type="button" onClick={() => setSent(!sent)} aria-describedby="relance-status" data-replay={sent || undefined} aria-label={sent ? "Rejouer la relance" : undefined}>
            {sent ? <RotateCcw aria-hidden="true" /> : <><ArrowUp aria-hidden="true" />Envoyer la relance</>}
          </button>
          {sent && <span className={s.sent}><Check aria-hidden="true" />Envoyée</span>}
        </div>
      </div>
      <small id="relance-status" role="status" className="sr-only">{sent ? "Aucun message envoyé." : "Démonstration sans envoi réel"}</small>
    </article>
  );
}

/** Un jour du planning filtre les heures affichées, pas le coût total du chantier. */
function Planning() {
  const [day, setDay] = useState<Day | null>(null);
  const total = day ? day.who.length * SHIFT_HOURS : WEEK_HOURS;
  return (
    <>
      <article className={`${s.card} ${s.planning}`}>
        <h3>Chez Sophie Martin, <span>du 28 au 30 décembre.</span></h3>
        <p className={s.hint}>Touchez un jour pour voir les heures.</p>
        <ol>
          {WEEK.map((entry) => (
            <li key={entry.date}>
              <p className={s.day}><b>{entry.day}</b><strong>{entry.date}</strong></p>
              <div className={s.lane}>
                <button type="button" className={s.event} data-start={entry.start} aria-pressed={day === entry}
                  aria-label={`${entry.task}, le ${entry.date} décembre, ${SHIFT_HOURS} h par personne : ${entry.who.map((id) => TEAM[id].name).join(", ")}`}
                  aria-controls="heures" onClick={() => setDay(day === entry ? null : entry)}>
                  <span>{entry.task}</span>
                  <small>{SHIFT_HOURS} h</small>
                  <span className={s.faces}>{entry.who.map((id) => <Initials key={id} id={id} />)}</span>
                </button>
              </div>
            </li>
          ))}
        </ol>
      </article>
      <article className={`${s.card} ${s.hours}`}>
        <h3>Les heures <span>par chantier.</span></h3>
        <div id="heures" className={s.details} aria-live="polite" aria-atomic="true">
          <p className={s.total}>{total} h<small>{day ? `${day.task} · ${day.date} décembre` : "Sophie Martin · 28 au 30 décembre"}</small></p>
          <ul>
            {PEOPLE.map((id) => {
              const worked = day ? Number(day.who.some(person => person === id))
                : WEEK.reduce((count, entry) => count + Number(entry.who.some(person => person === id)), 0);
              const hours = worked * SHIFT_HOURS;
              return (
                <li key={id}>
                  <Initials id={id} />
                  <span>{TEAM[id].name}</span>
                  <i aria-hidden="true"><span style={{ transform: `scaleX(${hours / total})` }} /></i>
                  <b>{hours} h</b>
                </li>
              );
            })}
          </ul>
        </div>
      </article>
    </>
  );
}

export function Follow({ budget }: { budget: number }) {
  return (
    <Section id="suivre" title={<>Après le devis, <span>le suivi du chantier.</span></>}>
      <div className={s.grid}>
        <OnSite />
        <Planning />
        <Margin budget={budget} />
        <Relance />
      </div>
    </Section>
  );
}
