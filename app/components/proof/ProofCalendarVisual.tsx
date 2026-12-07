import { useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";

const weekdays = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];

/** Septembre 2026 en vue mois, semaine commençant le lundi (31 août → 4 octobre). */
const cells = Array.from({ length: 35 }, (_, i) => {
  const offset = i - 1;
  if (offset < 0) return { day: 31, muted: true, key: "aug-31" };
  if (offset < 30) return { day: offset + 1, muted: false, key: `sep-${offset + 1}` };
  return { day: offset - 29, muted: true, key: `oct-${offset - 29}` };
});

type Tone = "sent" | "reminder" | "review";
const events: Record<number, { label: string; short: string; tone: Tone; title: string; when: string; detail: string }> = {
  4: { label: "Envoyé · démo", short: "Démo", tone: "sent", title: "Devis de démonstration", when: "Vendredi 4 septembre · exemple", detail: "Destinataire et montants illustratifs. Cette maquette ne transmet aucun document." },
  7: { label: "À relire", short: "À relire", tone: "reminder", title: "Relance à relire", when: "Lundi 7 septembre · exemple", detail: "Relisez le message et choisissez vous-même si vous souhaitez l'envoyer. Aucun envoi automatique." },
  11: { label: "Échéance", short: "Échéance", tone: "reminder", title: "Échéance de paiement", when: "Vendredi 11 septembre · exemple", detail: "Date illustrative à vérifier selon les conditions de la facture." },
  16: { label: "À pointer", short: "À pointer", tone: "review", title: "Paiement à pointer", when: "Mercredi 16 septembre · exemple", detail: "Vérifiez la réception du paiement avant de mettre à jour le statut." },
};

/** Calendrier d'exemple : les événements sont illustratifs et aucune action n'est exécutée. */
export function ProofCalendarVisual({ active }: { active: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!active) return;
    setReady(true);
  }, [active]);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const selectedEvent = selected !== null ? events[selected] : undefined;

  return (
    <div
      className={`pf-app pf-cal ${ready ? "is-active" : ""}`}
      role="group"
      aria-label="Maquette interactive d'un calendrier de suivi"
      onClick={(event) => { if (!(event.target as HTMLElement).closest(".pf-cal__pop, .pf-cal__chip")) setSelected(null); }}
    >
      <div className="pf-cal__bar">
        <span className="pf-cal__today">Exemple</span>
        <span className="pf-cal__nav" aria-hidden="true"><ChevronLeft /><ChevronRight /></span>
        <strong>Septembre 2026</strong>
        <span className="pf-cal__view">Mois <ChevronDown aria-hidden="true" /></span>
      </div>
      <div className="pf-cal__grid">
        {weekdays.map((weekday) => <span className="pf-cal__weekday" key={weekday}>{weekday}</span>)}
        {cells.map((cell, index) => {
          const isSep = !cell.muted;
          const event = isSep ? events[cell.day] : undefined;
          const column = index % 7;
          const row = Math.floor(index / 7);
          return (
            <div className={`pf-cal__cell ${cell.muted ? "is-muted" : ""}`} key={cell.key}>
              <span className="pf-cal__num">{cell.day}</span>
              {event && (
                <button
                  type="button"
                  className={`pf-cal__chip pf-cal__chip--${event.tone} ${selected === cell.day ? "is-selected" : ""}`}
                  style={{ "--e": cell.day } as React.CSSProperties}
                  aria-label={`${event.title}, ${event.when}`}
                  aria-expanded={selected === cell.day}
                  onClick={() => setSelected(selected === cell.day ? null : cell.day)}
                >
                  <span className="pf-long">{event.label}</span><span className="pf-short" aria-hidden="true">{event.short}</span>
                </button>
              )}
              {selectedEvent && isSep && selected === cell.day && (
                <div className={`pf-cal__pop pf-cal__pop--${column <= 1 ? "l" : column >= 5 ? "r" : "c"} ${row >= 2 ? "is-up" : ""}`} role="dialog" aria-label={selectedEvent.title}>
                  <button type="button" className="pf-cal__pop-close" aria-label="Fermer" onClick={() => setSelected(null)}><X /></button>
                  <b><i className={`sq sq--${selectedEvent.tone}`} />{selectedEvent.title}</b>
                  <small>{selectedEvent.when}</small>
                  <p>{selectedEvent.detail}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="pf-cal__legend">
        <span><i className="dot dot--sent" aria-hidden="true" />Événement d'exemple</span>
        <span><i className="dot dot--reminder" aria-hidden="true" />À vérifier</span>
      </div>
    </div>
  );
}
