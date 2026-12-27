import { Check } from "lucide-react";
import s from "./AppUI.module.css";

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
