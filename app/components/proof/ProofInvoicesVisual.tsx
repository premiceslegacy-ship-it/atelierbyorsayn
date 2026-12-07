import { useState } from "react";
import { Bell, Check, RotateCcw } from "lucide-react";

/** Données fictives : cette maquette n'affiche aucun dossier client réel. */
const invoices = [
  { number: "FAC-DÉMO-031", client: "Client de démonstration A", amount: 1280, due: "Échéance exemple · 8 sept.", settled: "Réglée dans la démo" },
  { number: "FAC-DÉMO-028", client: "Client de démonstration B", amount: 2200, due: "Échéance exemple · 12 sept.", settled: "Réglée dans la démo" },
  { number: "FAC-DÉMO-024", client: "Client de démonstration C", amount: 670, due: "Échéance exemple · 15 sept.", settled: "Réglée dans la démo" },
];

const euros = (value: number) => `${value.toLocaleString("fr-FR")} €`;

/** Maquette interactive de suivi : les statuts changent localement et ne déclenchent aucun paiement ni message. */
export function ProofInvoicesVisual({ active }: { active: boolean }) {
  const [settled, setSettled] = useState<boolean[]>(() => invoices.map(() => false));
  const remaining = invoices.reduce((sum, invoice, index) => (settled[index] ? sum : sum + invoice.amount), 0);

  return (
    <div className={`pf-app pf-invoices ${active ? "is-active" : ""}`} role="group" aria-label="Maquette interactive de suivi de factures">
      <div className="pf-app__head">
        <strong>Factures · exemple</strong>
        <span className="pf-app__head-right">
          <span className={`pf-invoices__pill ${remaining === 0 ? "is-ok" : ""}`} aria-live="polite">
            {remaining === 0 ? <><Check />État démo mis à jour</> : <>Total illustratif · {euros(remaining)}</>}
          </span>
          <button type="button" className="pf-replay" onClick={() => setSettled(invoices.map(() => false))} aria-label="Réinitialiser la maquette"><RotateCcw /></button>
        </span>
      </div>
      <ul className="pf-invoices__list">
        {invoices.map((invoice, index) => {
          const isSettled = settled[index];
          return (
            <li key={invoice.number}>
              <button
                type="button"
                className={`pf-invoices__row ${isSettled ? "is-settled" : ""}`}
                aria-pressed={isSettled}
                aria-label={`${invoice.number}, ${invoice.client}, ${euros(invoice.amount)}, exemple. ${isSettled ? "Annuler le statut simulé" : "Marquer comme réglée dans la maquette"}`}
                onClick={() => setSettled((current) => current.map((value, i) => (i === index ? !value : value)))}
              >
                <span className="pf-invoices__main">
                  <code>{invoice.number}</code>
                  <span>{invoice.client}</span>
                  <small className="pf-invoices__due">
                    <em className="pf-invoices__pending" aria-hidden={isSettled}>{invoice.due}</em>
                    <em className="pf-invoices__settled" aria-hidden={!isSettled}>{invoice.settled}</em>
                  </small>
                </span>
                <span className="pf-invoices__side">
                  <b>{euros(invoice.amount)}</b>
                  <span className="pf-badge-stack">
                    <span className="pf-badge pf-badge--pending" aria-hidden={isSettled}>À suivre</span>
                    <span className="pf-badge pf-badge--settled" aria-hidden={!isSettled}><Check />Réglée · démo</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="pf-reminder">
        <span className="pf-reminder__icon"><Bell /></span>
        <span className="pf-reminder__text"><b>Relance à préparer</b><small>À relire avant tout envoi · démonstration</small></span>
      </div>
    </div>
  );
}
