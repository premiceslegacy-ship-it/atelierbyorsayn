import { ChevronRight } from "lucide-react";
import { euro, type MartinQuote } from "./demo";
import { SIGNATURE } from "./signature";
import { IPhone } from "./IPhone";
import s from "./SignPhone.module.css";

/** À l'écran, la page de signature de l'app (/sign), mêmes libellés, données d'exemple. */
export function SignPhone({ quote, sent, opened, drawn, ready, signed }: {
  quote: MartinQuote; sent: boolean; opened: boolean; drawn: boolean; ready: boolean; signed: boolean;
}) {
  const state = signed ? "Devis signé" : opened ? "Devis ouvert" : sent ? "Devis reçu" : "Aperçu avant envoi";
  return (
    <IPhone time={signed ? "18:32" : opened ? "18:31" : "12:14"} className={s.phone} label={`${state} : ${quote.client}, DEV-2026-001, ${euro(quote.total)} TTC.`}>
      <div className={s.page}>
        <p className={s.org}>Morel Rénovation<small>Lyon</small></p>
        <p className={s.subject}>Devis DEV-2026-001 · {quote.title}</p>
        <div className={s.tile}><span>Montant TTC</span><b>{euro(quote.total)}</b><span>{quote.client}</span></div>
        <div className={s.group}><p>Consulter le devis<small>Ouvre le PDF dans un nouvel onglet</small></p><ChevronRight /></div>
        <p className={s.label}>Signature manuscrite</p>
        <div className={s.pad}>
          <svg viewBox="0 0 172 46" data-drawn={drawn || undefined} data-signed={signed || undefined}><path d={SIGNATURE} pathLength={1} /></svg>
        </div>
        <p className={s.note}>En signant ce devis, vous confirmez avoir lu et approuvé l’ensemble des conditions décrites.</p>
        <span className={s.button} data-ready={ready || undefined} data-signed={signed || undefined}>{opened && !signed ? "Signer le devis" : state}</span>
        <p className={s.proof}>Adresse IP et horodatage enregistrés comme preuve de signature.</p>
      </div>
    </IPhone>
  );
}
