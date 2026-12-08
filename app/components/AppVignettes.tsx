import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowDownLeft, ArrowUpRight, CalendarDays, Check, ChevronRight, Clock3, FileText, Paperclip, Send } from "lucide-react";
import styles from "./AppVignettes.module.css";

// Qualification Morel Rénovation : valeurs synthétiques cohérentes avec les
// parcours vérifiés. Fragments de présentation, aucun appel ni envoi de l'app.
const euros = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const money = (value: number) => `${euros.format(value)} €`;
const JOB = { budget: 4250, costs: 2984, labor: 384, materials: 1800, subcontracting: 800, hours: 16 };
const TABS = ["Travaux", "Équipe", "Argent"] as const;

export function ChantierScene() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Argent");
  const id = useId();
  return (
    <figure className={styles.heroScene} aria-label="Un chantier Atelier, du devis aux heures et aux dépenses">
      <div className={styles.documentBack} aria-hidden="true"><FileText /><span>DEV-2026-001</span><strong>{money(JOB.budget)}</strong><small>Maison Martin · HT</small><div className={styles.documentLines}><i /><i /><i /></div></div>
      <div className={styles.chantier}>
        <div className={styles.appBar}><img className={styles.appMark} src="/logo-atelier-noir.svg" width="70" height="8" alt="Atelier" /><span>Chantiers <ChevronRight /> Maison Martin</span><span className={styles.status}>En cours</span></div>
        <header className={styles.jobHeader}><div><small>Maison Martin · Lyon</small><p className={styles.jobTitle}>Salle de bain</p></div><span className={styles.progressRing}>33<small>%</small></span></header>
        <div className={styles.tabs} role="tablist" aria-label="Explorer le chantier illustré">
          {TABS.map((name, index) => <button key={name} type="button" role="tab" id={`${id}-${index}`} aria-controls={`${id}-panel`} aria-selected={tab === name} tabIndex={tab === name ? 0 : -1} onClick={() => setTab(name)} onKeyDown={(event) => {
            let next: number;
            if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
            else if (event.key === "ArrowLeft") next = (index + TABS.length - 1) % TABS.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = TABS.length - 1;
            else return;
            event.preventDefault(); setTab(TABS[next]);
            event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
          }}>{name}</button>)}
        </div>
        <div className={styles.jobPanel} role="tabpanel" tabIndex={0} id={`${id}-panel`} aria-labelledby={`${id}-${TABS.indexOf(tab)}`}>
          {tab === "Argent" ? <div className={styles.panelReveal} key="money"><div className={styles.financials}><div><small>Budget HT</small><strong>{money(JOB.budget)}</strong></div><div><small>Coûts HT</small><strong>{money(JOB.costs)}</strong></div><div><small>Marge provisoire</small><strong>{money(JOB.budget - JOB.costs)}</strong></div></div><div className={styles.budgetBar} role="img" aria-label="70,2 % du budget consommé"><span style={{ width: `${JOB.costs / JOB.budget * 100}%` }} /></div><div className={styles.costRow}><span>Matériaux</span><b>{money(JOB.materials)}</b></div><div className={styles.costRow}><span>Sous-traitance</span><b>{money(JOB.subcontracting)}</b></div><div className={styles.costRow}><span>Main-d’œuvre · {JOB.hours} h</span><b>{money(JOB.labor)}</b></div></div> : tab === "Travaux" ? <div className={styles.panelReveal} key="tasks"><div className={styles.panelHeading}><strong>Les travaux</strong><small>1 tâche sur 3 terminée</small></div>{["Dépose et préparation", "Pose des réseaux", "Pose et finitions"].map((task, index) => <div key={task} className={styles.task}><span className={index === 0 ? styles.checked : styles.unchecked}>{index === 0 && <Check />}</span><span>{task}</span><small>{index === 0 ? "Terminé" : "À faire"}</small></div>)}</div> : <div className={styles.panelReveal} key="team"><div className={styles.panelHeading}><strong>Heures sur le chantier</strong><small>16 h au total</small></div>{["Marc Dubois", "Julien Morel"].map((name) => <div className={styles.person} key={name}><span className={styles.initials}>{name.split(" ").map((part) => part[0]).join("")}</span><div><strong>{name}</strong><small>Pose des réseaux</small></div><b>8 h</b></div>)}</div>}
        </div>
      </div>
      <div className={styles.hoursSlip} aria-hidden="true"><span className={styles.clock}><Clock3 /></span><div><small>Heures du chantier</small><strong>16 h enregistrées</strong></div><Check /></div>
      <figcaption>Illustrations de l’app. Données d’exemple.</figcaption>
    </figure>
  );
}

// Motifs pile, planning et invite du skill Apple, portés en JSX avec les champs Atelier.
function Vignette({ kind, label, children }: { kind: string; label: string; children: ReactNode }) {
  return <div className={styles.scene} data-vignette={kind} role="img" aria-label={label}><div className={styles.stage} aria-hidden="true">{children}</div></div>;
}

const QUOTE_LINKS = [["quote-line", "quote-total"]] as const;
const HOURS_LINKS = [["julien", "hours-left"], ["marc", "hours-right"]] as const;
const PLANNING_LINKS = [["day-eight", "intervention"]] as const;
const SARAH_LINKS = [["quote-source", "draft-quote"], ["client-source", "draft-client"]] as const;
const ALLOCATION_LINKS = [["source-top", "cuisine"], ["source-bottom", "bathroom"]] as const;
type Wire = { d: string; ax: number; ay: number; bx: number; by: number };

// Coudes arrondis du motif Apple, calculés depuis les ports réels.
function SceneWires({ links }: { links: readonly (readonly [string, string])[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const [wires, setWires] = useState<Wire[]>([]);
  useEffect(() => {
    const stage = ref.current?.parentElement;
    if (!stage) return;
    let active = true;
    const update = () => {
      if (!active) return;
      const bounds = stage.getBoundingClientRect();
      const next = links.flatMap(([from, to]) => {
        const source = stage.querySelector(`[data-wire-port="${from}"]`);
        const target = stage.querySelector(`[data-wire-port="${to}"]`);
        if (!source || !target) return [];
        const a = source.getBoundingClientRect(), b = target.getBoundingClientRect();
        const ax = a.left + a.width / 2 - bounds.left, ay = a.top + a.height / 2 - bounds.top;
        const bx = b.left + b.width / 2 - bounds.left, by = b.top + b.height / 2 - bounds.top;
        const dx = bx - ax, dy = by - ay, sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
        const mid = ax + dx / 2, radius = Math.min(12, Math.abs(dx) / 2, Math.abs(dy) / 2);
        const d = Math.abs(dy) < 0.8 ? `M${ax} ${ay}H${bx}` : `M${ax} ${ay}H${mid - sx * radius}Q${mid} ${ay} ${mid} ${ay + sy * radius}V${by - sy * radius}Q${mid} ${by} ${mid + sx * radius} ${by}H${bx}`;
        return [{ d, ax, ay, bx, by }];
      });
      setWires(previous => previous.length === next.length && previous.every((wire, index) => wire.d === next[index].d) ? previous : next);
    };
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    update();
    void document.fonts.ready.then(update);
    return () => { active = false; observer.disconnect(); };
  }, [links]);
  return <svg ref={ref} className={styles.sceneWires} aria-hidden="true">{wires.map((wire, index) => <g key={index}><path d={wire.d} /><circle cx={wire.ax} cy={wire.ay} r="3" /><circle cx={wire.bx} cy={wire.by} r="3" /></g>)}</svg>;
}

export function QuoteScene() {
  return <Vignette kind="quote" label="La prestation de carrelage reprend quantité et prix unitaire ; le devis de trois lignes totalise 4 250 euros HT.">
    <SceneWires links={QUOTE_LINKS} />
    <div className={styles.quoteBehind}><FileText /><div className={styles.documentLines}><i /><i /><i /></div></div>
    <div className={styles.quoteSheet} data-vignette-surface>
      <div className={styles.documentHeading}><span>Prestation</span><small>Brouillon</small></div>
      <div className={styles.quoteField}><small>Désignation</small><strong>Pose du carrelage</strong></div>
      <div className={styles.quoteNumbers}><div><small>Quantité</small><b data-vignette-focus>12 <span>m²</span></b></div><div><small>Prix unitaire</small><b data-vignette-focus>110 €</b></div></div>
      <div className={styles.quoteLineTotal}><span>Montant HT</span><b data-vignette-focus>1 320 €</b></div>
      <i className={styles.bottomPort} data-wire-port="quote-line" />
    </div>
    <div className={styles.quoteTotal} data-vignette-focus data-vignette-surface><i className={styles.topPort} data-wire-port="quote-total" /><small>Devis · 3 lignes</small><strong>4 250 € HT</strong></div>
  </Vignette>;
}

export function HoursScene() {
  return <Vignette kind="hours" label="Les huit heures de Julien et les huit heures de Marc sont réunies sur le chantier Salle de bain, soit seize heures enregistrées.">
    <SceneWires links={HOURS_LINKS} />
    <div className={styles.hourPerson} data-vignette-focus><span className={styles.workerAvatar}>JM</span><strong>Julien Morel</strong><b>8 <small>h</small></b><i className={styles.bottomPort} data-wire-port="julien" /></div>
    <div className={styles.hourPerson} data-vignette-focus><span className={styles.workerAvatar}>MD</span><strong>Marc Dubois</strong><b>8 <small>h</small></b><i className={styles.bottomPort} data-wire-port="marc" /></div>
    <div className={styles.hoursTotal} data-vignette-focus><i className={styles.totalPortLeft} data-wire-port="hours-left" /><i className={styles.totalPortRight} data-wire-port="hours-right" /><Clock3 /><div><small>Salle de bain</small><strong>16 h enregistrées</strong></div></div>
  </Vignette>;
}

export function PlanningScene() {
  return <Vignette kind="planning" label="Le planning du 7 au 9 décembre présente les interventions ; Marc est prévu pour la pose des réseaux le mardi 8 de 8 heures à midi.">
    <SceneWires links={PLANNING_LINKS} />
    <div className={styles.agenda} data-vignette-surface><div className={styles.agendaHeading}><CalendarDays /><strong>Décembre</strong><span>Semaine</span></div><div className={styles.weekStrip}><div><small>Lun.</small><b data-vignette-focus>7</b><i /></div><div className={styles.selectedDay}><small>Mar.</small><b data-vignette-focus>8</b><i /></div><div><small>Mer.</small><b data-vignette-focus>9</b><i /></div></div><i className={styles.bottomPort} data-wire-port="day-eight" /></div>
    <div className={styles.nextVisit}><CalendarDays /><div className={styles.documentLines}><i /><i /><i /></div></div>
    <div className={styles.workTicket} data-vignette-focus data-vignette-surface><i className={styles.topPort} data-wire-port="intervention" /><div><span>08:00 à 12:00</span><b>4 h</b></div><strong>Pose des réseaux</strong><footer><span>Salle de bain</span><span className={styles.workerAvatar}>MD</span></footer></div>
  </Vignette>;
}

export function SarahScene() {
  return <Vignette kind="sarah" label="Une demande à Sarah prépare un brouillon de relance pour Madame Martin, qui reste à confirmer avant l’envoi.">
    <SceneWires links={SARAH_LINKS} />
    <div className={styles.sourceChip} data-vignette-focus data-vignette-surface><FileText /><span>DEV-2026-001</span><i className={styles.bottomPort} data-wire-port="quote-source" /></div>
    <div className={styles.sourceChip} data-vignette-focus data-vignette-surface><span className={styles.clientMark}>SM</span><span>Sophie Martin</span><i className={styles.bottomPort} data-wire-port="client-source" /></div>
    <div className={styles.draft} data-vignette-focus data-vignette-surface><i className={styles.totalPortLeft} data-wire-port="draft-quote" /><i className={styles.totalPortRight} data-wire-port="draft-client" /><span className={styles.confirmTag} data-vignette-focus>À confirmer</span><div><FileText /><strong>Relance</strong></div><p>Bonjour Mme Martin, avez-vous pu regarder le devis ?</p></div>
    <div className={styles.composer} data-vignette-focus data-vignette-surface><span className={styles.sarahMark}>S</span><span>Une relance pour Mme Martin.</span><b><Send /></b></div>
  </Vignette>;
}

export function AllocationScene() {
  return <Vignette kind="allocation" label="La facture de mille euros HT reste liée à son original ; six cents euros vont au chantier Cuisine et quatre cents au chantier Salle de bain.">
    <SceneWires links={ALLOCATION_LINKS} />
    <div className={styles.originalBack} />
    <div className={styles.original}><FileText /><strong>Plomberie Rhône</strong><small>PR-2026-185</small><div className={styles.documentLines}><i /><i /><i /></div><b data-vignette-focus>1 000 €</b><small>Total HT</small><i className={styles.sourcePortTop} data-wire-port="source-top" /><i className={styles.sourcePortBottom} data-wire-port="source-bottom" /></div>
    <div className={styles.allocations}><div data-vignette-focus><i className={styles.allocationPort} data-wire-port="cuisine" /><strong>Cuisine</strong><b>600 €</b></div><div data-vignette-focus><i className={styles.allocationPort} data-wire-port="bathroom" /><strong>Salle de bain</strong><b>400 €</b></div></div>
    <div className={styles.allocationCheck}><Paperclip /> Original conservé</div>
  </Vignette>;
}

export function MarginScene() {
  return <div className={styles.marginScene}><div className={styles.marginMain}><small>Marge provisoire du chantier</small><strong>{money(JOB.budget - JOB.costs)}</strong><span>29,8 % du budget HT</span><div className={styles.marginMeter}><i style={{ width: `${(JOB.budget - JOB.costs) / JOB.budget * 100}%` }} /></div></div><div className={styles.marginDetails}><div><ArrowDownLeft /><span>Budget HT</span><b>{money(JOB.budget)}</b></div><div><ArrowUpRight /><span>Coûts HT</span><b>{money(JOB.costs)}</b></div><p>Heures, matériaux et sous-traitance inclus.</p></div></div>;
}
