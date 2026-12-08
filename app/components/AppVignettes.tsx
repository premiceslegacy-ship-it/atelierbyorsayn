import { useId, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Check, ChevronRight, Clock3, FileText, Mic, Paperclip } from "lucide-react";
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

export function QuoteScene() {
  return <div className={`${styles.scene} ${styles.quoteScene}`} aria-hidden="true">
    <div className={styles.quoteSheet}>
      <div className={styles.documentHeading}><span>Devis</span><small>DEV-2026-001</small></div>
      <strong className={styles.quoteClient}>Maison Martin</strong><small>Salle de bain</small>
      <div className={styles.quoteItems}>{[["Dépose et évacuation", "480 €"], ["Pose des réseaux", "2 450 €"], ["Carrelage · 12 m²", "1 320 €"]].map(([label, amount]) => <div key={label}><span>{label}</span><b>{amount}</b></div>)}</div>
      <div className={styles.quoteTotal}><small>Total HT</small><strong>4 250 €</strong></div>
    </div>
  </div>;
}

export function HoursScene() {
  return <div className={`${styles.scene} ${styles.hoursScene}`} aria-hidden="true"><div className={styles.timeSlip}><span className={styles.slipDay}>Mardi 8 décembre</span><div className={styles.largeTime}>8<span> h</span></div><strong>Pose des réseaux</strong><small>Salle de bain · Maison Martin</small><div className={styles.timeScale}><i /><i /><i /><i /><i /><i /><i /><i /></div><div className={styles.person}><span className={styles.initials}>JM</span><div><strong>Julien Morel</strong><small>Heures enregistrées</small></div><Check /></div></div></div>;
}

export function PlanningScene() {
  return <div className={`${styles.scene} ${styles.planningScene}`} aria-hidden="true"><div className={styles.agenda}><div className={styles.agendaHeading}><strong>Décembre</strong><small>7 au 9</small></div>{[["Lun", "7", "Préparation", "Salle de bain"], ["Mar", "8", "Pose des réseaux", "Salle de bain"], ["Mer", "9", "Intervention cuisine", "Cuisine"]].map(([day, date, work, job], index) => <div className={styles.agendaDay} key={day}><div><small>{day}</small><b>{date}</b></div><div className={index === 1 ? styles.selectedSlot : styles.slot}><small>08:00 à 12:00</small><strong>{work}</strong><span>{job} · Marc Dubois</span></div></div>)}</div></div>;
}

export function SarahScene() {
  return <div className={`${styles.scene} ${styles.sarahScene}`} aria-hidden="true">
    <div className={styles.sarahWindow}>
      <div className={styles.sarahHeading}><span className={styles.sarahMark}><Mic /></span><div><strong>Sarah</strong><small>Votre assistante Atelier</small></div></div>
      <div className={styles.draft}><div><FileText /><strong>Relance à relire</strong></div><p>Bonjour Mme Martin, avez-vous pu regarder le devis ?</p></div>
      <div className={styles.composer}><span>Une relance pour Mme Martin.</span><ArrowUpRight /></div>
    </div>
  </div>;
}

export function AllocationScene() {
  return <div className={`${styles.scene} ${styles.allocationScene}`} aria-hidden="true"><div className={styles.original}><FileText /><strong>Plomberie Rhône</strong><small>PR-2026-185</small><div className={styles.documentLines}><i /><i /><i /></div><b>1 000 € HT</b><span><Paperclip /> Pièce d’origine</span></div><div className={styles.splitConnector}><i /><span /></div><div className={styles.allocations}><div><span className={styles.jobDot} /><small>Maison Martin</small><strong>Cuisine</strong><b>600 € HT</b></div><div><span className={styles.jobDot} /><small>Maison Martin</small><strong>Salle de bain</strong><b>400 € HT</b></div><span className={styles.allocationCheck}><Check /> Total réparti : 1 000 € HT</span></div></div>;
}

export function MarginScene() {
  return <div className={styles.marginScene}><div className={styles.marginMain}><small>Marge provisoire du chantier</small><strong>{money(JOB.budget - JOB.costs)}</strong><span>29,8 % du budget HT</span><div className={styles.marginMeter}><i style={{ width: `${(JOB.budget - JOB.costs) / JOB.budget * 100}%` }} /></div></div><div className={styles.marginDetails}><div><ArrowDownLeft /><span>Budget HT</span><b>{money(JOB.budget)}</b></div><div><ArrowUpRight /><span>Coûts HT</span><b>{money(JOB.costs)}</b></div><p>Heures, matériaux et sous-traitance inclus.</p></div></div>;
}
