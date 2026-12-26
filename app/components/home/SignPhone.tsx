import { ChevronRight } from "lucide-react";
import { MARTIN_QUOTE, euro } from "./demo";
import { SIGNATURE } from "./signature";
import { useScene } from "./useScene";
import { IPhone } from "./IPhone";
import s from "./SignPhone.module.css";

/** Le client arrive sur la page, dessine, et le bouton « Signer » s'allume. */
const TIMING = [900, 1600];

/** À l'écran, la page de signature de l'app (/sign), mêmes libellés, données d'exemple. */
export function SignPhone() {
  const { ref, step } = useScene(TIMING);
  const drawn = step > 0;
  const ready = step > 1;
  return (
    <IPhone ref={ref} time="18:31" className={s.phone} label="Exemple : sur son téléphone, Sophie Martin consulte le devis DEV-2026-001 de 4 675,00 €, dessine sa signature et appuie sur « Signer le devis ».">
      <div className={s.page}>
        <p className={s.org}>Morel Rénovation<small>Lyon</small></p>
        <p className={s.subject}>Devis DEV-2026-001 - Rénovation complète de salle de bain</p>
        <div className={s.tile}><span>Montant TTC</span><b>{euro(MARTIN_QUOTE.total)}</b><span>Sophie Martin</span></div>
        <div className={s.group}><p>Consulter le devis<small>Ouvre le PDF dans un nouvel onglet</small></p><ChevronRight /></div>
        <p className={s.label}>Signature manuscrite</p>
        <div className={s.pad}>
          <svg viewBox="0 0 172 46" data-drawn={drawn || undefined}><path d={SIGNATURE} pathLength={1} /></svg>
        </div>
        <p className={s.note}>En signant ce devis, vous confirmez avoir lu et approuvé l’ensemble des conditions décrites.</p>
        <span className={s.button} data-ready={ready || undefined}>Signer le devis</span>
        <p className={s.proof}>Adresse IP et horodatage enregistrés comme preuve de signature.</p>
      </div>
    </IPhone>
  );
}
