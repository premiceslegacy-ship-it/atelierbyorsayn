import { useState } from "react";
import { CheckCheck, CircleCheck, RotateCcw, Send } from "lucide-react";

const lines = [
  { label: "Bardage acier galvanisé", qty: "200", unit: "m²", pu: "65,00 €", total: "13 000,00 €" },
  { label: "Pose et fixations", qty: "200", unit: "m²", pu: "38,00 €", total: "7 600,00 €" },
  { label: "Échafaudage et accessoires", qty: "1", unit: "forfait", pu: "1 800,00 €", total: "1 800,00 €" },
];

type Stage = "draft" | "sent" | "signed";

/** Devis illustratif : les actions changent seulement la maquette et ne transmettent ni document ni signature. */
export function ProofQuoteVisual({ active }: { active: boolean }) {
  const [stage, setStage] = useState<Stage>("draft");

  return (
    <div className="pf-quote" data-stage={stage} data-active={active} role="group" aria-label="Maquette interactive de devis, sans envoi ni signature réelle">
      <button type="button" className="pf-replay pf-quote__replay" onClick={() => setStage("draft")} aria-label="Réinitialiser la maquette"><RotateCcw /></button>
      <div className="pf-paper-frame">
        <div className="pf-paper">
          <div className="pf-paper__head">
            <img className="pf-paper__logo" src="/logo-atelier-noir.svg" alt="" width="706" height="80" />
            <span className="pf-paper__company"><b>Entreprise de démonstration</b>Coordonnées non renseignées</span>
          </div>
          <h4>DEVIS N° DEV-DÉMO-001</h4>
          <p className="pf-paper__dates">Date : exemple<span>Montants illustratifs, à confirmer</span></p>
          <i className="pf-paper__accent" />
          <div className="pf-paper__parties">
            <span><small>ÉMETTEUR</small><b>Entreprise de démonstration</b></span>
            <span><small>CLIENT</small><b>Client de démonstration</b></span>
          </div>
          <table>
            <thead><tr><th>DÉSIGNATION</th><th>QTÉ</th><th>UNITÉ</th><th>PU HT</th><th>TOTAL HT</th></tr></thead>
            <tbody>
              <tr className="is-lot"><td colSpan={5}>CHANTIER · EXEMPLE</td></tr>
              {lines.map((line) => (
                <tr key={line.label}><td>{line.label}</td><td>{line.qty}</td><td>{line.unit}</td><td>{line.pu}</td><td>{line.total}</td></tr>
              ))}
            </tbody>
          </table>
          <div className="pf-paper__totals">
            <span>Total HT<b>22 400,00 €</b></span>
            <span>TVA 20 % · à vérifier<b>4 480,00 €</b></span>
            <span className="is-ttc">TOTAL TTC<b>26 880,00 €</b></span>
          </div>
          {stage === "signed" ? (
            <div className="pf-paper__sign is-signed">
              <b>Signature simulée</b>
              Aucune signature réelle n'est recueillie.
            </div>
          ) : (
            <div className="pf-paper__sign">Emplacement de signature · exemple</div>
          )}
        </div>
      </div>

      {stage === "draft" && (
        <div className="pf-mail pf-mail--draft" key="draft">
          <p className="pf-mail__kicker">Maquette interactive · aucun envoi</p>
          <p className="pf-mail__subject">DEVIS-DÉMO-001 · Client de démonstration</p>
          <p className="pf-mail__amount"><small>Montant TTC · exemple</small><b>26 880,00 €</b></p>
          <button type="button" className="pf-mail__cta" onClick={() => setStage("sent")}><Send />Simuler l'envoi</button>
          <p className="pf-mail__status is-muted">Aucun email ni document ne sera envoyé.</p>
        </div>
      )}
      {stage === "sent" && (
        <div className="pf-mail" key="sent">
          <div className="pf-mail__head">
            <img className="pf-mail__logo" src="/logo-atelier-noir.svg" alt="" width="26" height="26" />
            <span><b>Entreprise de démonstration</b><small>à Client de démonstration</small></span>
            <time>Démo</time>
          </div>
          <p className="pf-mail__subject">Votre devis DEV-DÉMO-001</p>
          <p className="pf-mail__amount"><small>Montant TTC · exemple</small><b>26 880,00 €</b></p>
          <button type="button" className="pf-mail__cta" onClick={() => setStage("signed")}>Simuler la signature →</button>
          <p className="pf-mail__status"><CheckCheck />Étape locale à titre illustratif</p>
        </div>
      )}
      {stage === "signed" && (
        <div className="pf-mail pf-mail--signed" key="signed">
          <p className="pf-mail__done"><CircleCheck />Étape simulée</p>
          <p className="pf-mail__amount"><small>Montant illustratif</small><b>26 880,00 €</b></p>
          <p className="pf-mail__status"><CheckCheck />Aucune signature réelle n'a été recueillie.</p>
          <p className="pf-mail__status is-muted">Aucun email n'a été envoyé.</p>
        </div>
      )}
    </div>
  );
}
