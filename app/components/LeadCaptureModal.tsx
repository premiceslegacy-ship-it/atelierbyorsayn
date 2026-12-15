import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { LeadCaptureForm, type LeadSubmission } from "./LeadCaptureForm";
import { trackConversion } from "./ConversionLink";
import { trackMetaEvent } from "../lib/metaPixel";
import type { LeadFormConfig } from "../data/leadForms";
import styles from "./LeadCaptureModal.module.css";

type LeadCaptureModalProps = {
  open: boolean;
  onClose: () => void;
  whatsappUrl: string;
  /** Config de capture (base Notion, variante de champs, source Notion). */
  config: LeadFormConfig;
  /** Origine du clic pour le tracking interne (ex: "metier-hero-tolier", "navbar"). */
  trackingSource: string;
};

async function submitLead(submission: LeadSubmission) {
  const response = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });
  if (!response.ok) throw new Error(`Lead API responded with ${response.status}`);
}

export function LeadCaptureModal({ open, onClose, whatsappUrl, config, trackingSource }: LeadCaptureModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const backdropPointerRef = useRef(false);
  const pendingRequestRef = useRef<{ popup: Window | null; active: boolean } | null>(null);
  const dismiss = () => {
    const request = pendingRequestRef.current;
    if (request) {
      request.active = false;
      request.popup?.close();
    }
    onClose();
  };

  useEffect(() => {
    if (!open) {
      const request = pendingRequestRef.current;
      if (request) {
        request.active = false;
        request.popup?.close();
      }
      setStatus("idle");
    }
  }, [open]);

  useEffect(() => () => {
    const request = pendingRequestRef.current;
    if (request) {
      request.active = false;
      request.popup?.close();
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      const activeElement = document.activeElement;
      restoreFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
      dialog.showModal();
      const firstField = dialog.querySelector<HTMLInputElement>(".lead-form input:not([type='hidden']):not([disabled])");
      if (firstField) firstField.focus({ preventScroll: true });
      else dialog.querySelector<HTMLElement>(".lead-modal__close")?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
      const restoreFocus = restoreFocusRef.current;
      restoreFocusRef.current = null;
      if (restoreFocus?.isConnected) restoreFocus.focus({ preventScroll: true });
    }

    return () => {
      if (!dialog.open) return;
      dialog.close();
      const restoreFocus = restoreFocusRef.current;
      restoreFocusRef.current = null;
      if (restoreFocus?.isConnected) restoreFocus.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (status !== "idle") statusRef.current?.focus({ preventScroll: true });
  }, [status]);


  const proceedToWhatsApp = (whatsappWindow: Window | null, captured: boolean) => {
    // Une capture échouée reste un contact tenté, pas un Lead acquis.
    trackConversion({ source: trackingSource, page: window.location.pathname, tier: "none" }, { skipPixel: true });
    trackMetaEvent(captured ? "Lead" : "Contact");
    if (whatsappWindow) {
      whatsappWindow.location.replace(whatsappUrl);
      return;
    }
    // Si le navigateur refuse la nouvelle fenêtre, le contact reste garanti dans l'onglet courant.
    window.location.assign(whatsappUrl);
  };

  const handleSubmit = async (submission: LeadSubmission) => {
    if (pendingRequestRef.current) return;
    // L'ouverture reste dans le geste utilisateur, avant l'attente réseau.
    const whatsappWindow = window.open("about:blank", "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    const request = { popup: whatsappWindow, active: true };
    pendingRequestRef.current = request;
    setSubmitting(true);
    let captured = false;
    try {
      await submitLead(submission);
      captured = true;
    } catch {
      // Un échec de capture ne doit pas bloquer le contact WhatsApp demandé.
    } finally {
      pendingRequestRef.current = null;
      if (!dialogRef.current) return;
      setSubmitting(false);
      if (request.active) {
        setStatus(captured ? "success" : "error");
        proceedToWhatsApp(whatsappWindow, captured);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onKeyDown={(event) => {
        if (event.key !== "Tab" || event.ctrlKey || event.metaKey || event.altKey) return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
        )).filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== "hidden");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
      onPointerDown={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        backdropPointerRef.current = event.target === event.currentTarget &&
          (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom);
      }}
      onClick={(event) => {
        if (!backdropPointerRef.current || event.target !== event.currentTarget) return;
        backdropPointerRef.current = false;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
      }}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
    >
      <button type="button" className="lead-modal__close" onClick={dismiss} aria-label="Fermer">
        <X aria-hidden="true" />
      </button>
      <h2 id="lead-modal-title">{trackingSource === "home-hero" ? "Demander une démo" : "Parler à Samuel"}</h2>
      <p className={styles.intro}>{trackingSource === "home-hero" ? "Samuel vous propose un créneau sur WhatsApp." : "Samuel vous répond sur WhatsApp."}</p>
      {status === "success" || status === "error" ? (
        <div
          ref={statusRef}
          className={`lead-modal__done ${status === "error" ? "is-error" : ""}`}
          role="status"
          aria-live="polite"
          tabIndex={-1}
        >
          {status === "success" && <CheckCircle2 aria-hidden="true" />}
          <p>{status === "success" ? "Merci, votre demande est enregistrée." : "La demande n'a pas pu être enregistrée."}</p>
          <small>{status === "success" ? "Un brouillon WhatsApp s'ouvre ; vous pourrez relire le message avant de l'envoyer." : "Un brouillon WhatsApp s'ouvre pour poursuivre. Vous pourrez le relire avant l'envoi."}</small>
        </div>
      ) : (
        <LeadCaptureForm config={config} onSubmit={handleSubmit} submitting={submitting} submitLabel="Continuer sur WhatsApp" />
      )}
      <a className={styles.privacy} href="/confidentialite" target="_blank" rel="noreferrer">Confidentialité</a>
    </dialog>
  );
}
