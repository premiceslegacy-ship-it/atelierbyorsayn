import { useId, useState } from "react";
import { Loader2 } from "lucide-react";
import { BTP_DOULEURS, SITE_METIERS, type LeadFormConfig } from "../data/leadForms";
import { isAdsLanding } from "./ConversionLink";

export const METAUX_OPTIONS = ["Aluminium", "Cuivre", "Zinc", "Inox", "Acier", "Plusieurs"] as const;

export type LeadFormValues = {
  prenom: string;
  entreprise: string;
  telephone: string;
  metier: string;
  /** Affiché uniquement quand config.showMetaux est vrai (tôlier/métallier). */
  metaux: string[];
  douleurs: string[];
};

/** Payload envoyé à /api/lead : les valeurs, le canal, l'offre, la page et la campagne. */
export type LeadSubmission = LeadFormValues & {
  key: string;
  source: string;
  offer: string;
  page: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
};

/** Tolère espaces, points, tirets, indicatif +33/0033 : bloque seulement le vide ou trop court, jamais un format FR valide mais inhabituel. */
const PHONE_MIN_DIGITS = 9;

function isPhonePlausible(value: string) {
  return value.replace(/\D/g, "").length >= PHONE_MIN_DIGITS;
}

export function LeadCaptureForm({
  config,
  onSubmit,
  submitting,
  submitLabel = "Recevoir mes infos",
}: {
  config: LeadFormConfig;
  onSubmit: (submission: LeadSubmission) => void;
  submitting: boolean;
  submitLabel?: string;
}) {
  const [values, setValues] = useState<LeadFormValues>({
    prenom: "",
    entreprise: "",
    telephone: "",
    metier: config.defaultMetier ?? "",
    metaux: [],
    douleurs: [],
  });
  const [touched, setTouched] = useState(false);
  // Capturé une seule fois : l'URL d'atterrissage porte le signal ads, pas forcément la page où le formulaire s'ouvre.
  const [fromAds] = useState(isAdsLanding);
  const formId = useId();

  const phoneValid = isPhonePlausible(values.telephone);
  const canSubmit = values.prenom.trim().length > 0 && phoneValid;

  const toggleIn = (field: "metaux" | "douleurs", value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: prev[field].includes(value) ? prev[field].filter((v) => v !== value) : [...prev[field], value],
    }));
  };

  return (
    <form
      className="lead-form"
      onSubmit={(event) => {
        event.preventDefault();
        setTouched(true);
        if (!canSubmit) return;
        const utm = new URLSearchParams(window.location.search);
        onSubmit({
          ...values,
          key: config.key,
          source: fromAds ? "Ads" : config.source,
          offer: config.offer,
          page: window.location.pathname,
          utm_source: utm.get("utm_source")?.slice(0, 120) ?? "",
          utm_medium: utm.get("utm_medium")?.slice(0, 120) ?? "",
          utm_campaign: utm.get("utm_campaign")?.slice(0, 120) ?? "",
          utm_content: utm.get("utm_content")?.slice(0, 120) ?? "",
          utm_term: utm.get("utm_term")?.slice(0, 120) ?? "",
        });
      }}
      noValidate
    >
      <div className="lead-form__field">
        <label htmlFor={`${formId}-prenom`}>Prénom</label>
        <input
          id={`${formId}-prenom`}
          type="text"
          autoComplete="given-name"
          value={values.prenom}
          onChange={(event) => setValues((prev) => ({ ...prev, prenom: event.target.value }))}
          placeholder="Votre prénom"
          aria-invalid={touched && !values.prenom.trim() || undefined}
          aria-describedby={touched && !values.prenom.trim() ? `${formId}-prenom-error` : undefined}
          required
        />
        {touched && !values.prenom.trim() && <small id={`${formId}-prenom-error`} className="lead-form__error">Indiquez votre prénom.</small>}
      </div>


      <div className="lead-form__field">
        <label htmlFor={`${formId}-telephone`}>Téléphone</label>
        <input
          id={`${formId}-telephone`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.telephone}
          onChange={(event) => setValues((prev) => ({ ...prev, telephone: event.target.value }))}
          placeholder="06 12 34 56 78"
          aria-invalid={touched && !phoneValid || undefined}
          aria-describedby={touched && !phoneValid ? `${formId}-telephone-error` : undefined}
          required
        />
        {touched && !phoneValid && <small id={`${formId}-telephone-error`} className="lead-form__error">Numéro incomplet.</small>}
      </div>

      <details className="lead-form__optional">
        <summary>Préciser mon besoin <span>(facultatif)</span></summary>
      <div className="lead-form__field">
        <label htmlFor={`${formId}-entreprise`}>Entreprise</label>
        <input
          id={`${formId}-entreprise`}
          type="text"
          autoComplete="organization"
          value={values.entreprise}
          onChange={(event) => setValues((prev) => ({ ...prev, entreprise: event.target.value }))}
          placeholder="Nom de votre entreprise"
        />
      </div>
      <div className="lead-form__field">
        <label htmlFor={`${formId}-metier`}>Métier</label>
        <select
          id={`${formId}-metier`}
          value={values.metier}
          onChange={(event) => setValues((prev) => ({ ...prev, metier: event.target.value }))}
        >
          <option value="">Choisir un métier</option>
          {SITE_METIERS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      {config.showMetaux && (
        <fieldset className="lead-form__field">
          <legend className="lead-form__label">Métaux travaillés</legend>
          <div className="lead-form__checks">
            {METAUX_OPTIONS.map((metal) => (
              <label key={metal} className="lead-form__check">
                <input type="checkbox" checked={values.metaux.includes(metal)} onChange={() => toggleIn("metaux", metal)} />
                <span>{metal}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="lead-form__field">
        <legend className="lead-form__label">Ce qui vous pèse le plus</legend>
        <div className="lead-form__checks lead-form__checks--stack">
          {BTP_DOULEURS.map((douleur) => (
            <label key={douleur} className="lead-form__check">
              <input type="checkbox" checked={values.douleurs.includes(douleur)} onChange={() => toggleIn("douleurs", douleur)} />
              <span>{douleur}</span>
            </label>
          ))}
        </div>
      </fieldset>
      </details>

      <button type="submit" className="button button--primary lead-form__submit" disabled={submitting} aria-busy={submitting}>
        {submitting ? <Loader2 className="lead-form__spinner" aria-hidden="true" /> : null}
        {submitting ? "Envoi en cours" : submitLabel}
      </button>
    </form>
  );
}
