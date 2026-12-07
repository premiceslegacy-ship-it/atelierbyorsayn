import { useState } from "react";
import { Calculator, ChevronDown, MailQuestion, Receipt, Search } from "lucide-react";

const checks = [
  {
    icon: Receipt,
    label: "Lignes du devis",
    status: "À vérifier",
    detail: "Comparez les quantités et les prix avec vos références avant de valider le montant.",
  },
  {
    icon: Search,
    label: "Sources de prix",
    status: "À vérifier",
    detail: "Les sources disponibles restent visibles pour que vous puissiez juger si elles conviennent au chantier.",
  },
  {
    icon: Calculator,
    label: "TVA",
    status: "À confirmer",
    detail: "Vérifiez le taux applicable selon le type de travaux et la situation du client.",
  },
  {
    icon: MailQuestion,
    label: "Envoi du devis",
    status: "Votre décision",
    detail: "Relisez le document, corrigez si besoin, puis choisissez vous-même de l'envoyer.",
  },
];

/** Maquette de vérification d'un devis : les choix et les montants restent sous le contrôle de l'artisan. */
export function ProofTimeVisual({ active }: { active: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={`pf-app pf-time ${active ? "is-active" : ""}`} role="group" aria-label="Maquette interactive des points à vérifier avant l'envoi d'un devis">
      <div className="pf-time__top">
        <span><small>Maquette de devis</small><b>Avant l'envoi</b></span>
      </div>
      <p className="pf-time__title">Points de contrôle · exemple</p>
      <ul className="pf-time__list">
        {checks.map(({ icon: Icon, label, status, detail }, index) => {
          const isOpen = open === index;
          const detailId = `pf-time-detail-${index}`;
          return (
            <li key={label} className={isOpen ? "is-open" : ""} style={{ "--i": index } as React.CSSProperties}>
              <button type="button" className="pf-time__row" aria-expanded={isOpen} aria-controls={detailId} onClick={() => setOpen(isOpen ? null : index)}>
                <span className="pf-time__icon"><Icon /></span>
                <span className="pf-time__label"><b>{label}</b><small>Exemple · à revoir</small></span>
                <em>{status}</em>
                <ChevronDown className="pf-time__chevron" aria-hidden="true" />
              </button>
              <div id={detailId} className="pf-time__detail" aria-hidden={!isOpen}>
                <div><p>{detail}</p></div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
