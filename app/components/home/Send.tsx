import { mountLiquidLens } from "../../lib/liquidGlass";
import { euro, type MartinQuote } from "./demo";
import { Section } from "./Section";
import { SignPhone } from "./SignPhone";
import { IPhone } from "./IPhone";
import { TrialLink } from "./CTA";
import { useScene } from "./useScene";
import { useDepth } from "./useDepth";
import s from "./Send.module.css";

/** Réception, ouverture, tracé (1,4 s), validation, confirmation, notification, planning. */
const TIMING = [750, 900, 1600, 500, 600, 800];

export function Send({ quote }: { quote: MartinQuote }) {
  const { ref: sceneRef, step, replay } = useScene(TIMING, true);
  const depth = useDepth<HTMLDivElement>();
  const sent = step >= 0;
  const signed = step >= 4;
  const total = euro(quote.total);
  const notices = [
    { step: 0, time: "12:14", title: "Devis reçu", text: quote.client },
    { step: 5, time: "18:32", title: `${quote.client} a signé`, text: `${total} TTC` },
    { step: 6, time: "18:33", title: "Chantier planifié", text: "Lundi 28 décembre, 8 h" },
  ];
  return (
    <Section id="envoyer" title={<>Parti du chantier, <span>signé le soir sur le téléphone de votre client.</span></>}>
      <div ref={depth} className={s.stage}>
        <div ref={sceneRef} className={s.scene}>
          <div className={s.mine}>
            <IPhone time="12:14" background="#f2f1f6" label={`Devis DEV-2026-001 de ${quote.client}, ${total} TTC, ${sent ? "envoyé" : "à vérifier"}.`}>
              <img className={s.header} src="/images/home/devis-mobile.webp" width="390" height="788" alt="" loading="lazy" decoding="async" />
              <div className={s.document}>
                <span>{sent ? "Envoyé" : "Brouillon"}</span>
                <p>Client<b>{quote.client}</b></p>
                <p>Validité<b>30 jours</b></p>
                <div className={s.lines}>
                  {quote.lines.map((line) => (
                    <p key={line.label}><span>{line.short ?? line.label}<small>{line.detail}</small></span><b>{euro(line.amount)}</b></p>
                  ))}
                </div>
                <p>Total HT<b>{euro(quote.section)}</b></p>
                <p>TVA 10 %<b>{euro(quote.tax)}</b></p>
                <p className={s.total}>Total TTC<b>{total}</b></p>
              </div>
            </IPhone>
          </div>
          <div className={s.sequence}>
            {!sent && <p className={s.summary}>{quote.client} · 26 décembre<strong>{total} TTC</strong></p>}
            <button type="button" className={s.review} onClick={replay} disabled={sent && step !== Infinity}>
              {!sent ? "Vérifier et envoyer" : step === Infinity ? "Rejouer l’envoi" : "Devis envoyé"}
            </button>
            <small>Démonstration sans envoi réel</small>
            <ul className={s.notices} aria-live="polite">
              {notices.map((notice) => step >= notice.step && (
                <li key={notice.title}>
                  <i ref={mountLiquidLens} className={s.lens} data-liquid="" data-vl-flou="10" data-vl-teinte="rgba(248,247,243,.9)" aria-hidden="true" />
                  <img src="/icon_meta-48.png" alt="" width="40" height="40" />
                  <p><b>{notice.title}</b><span>{notice.text}</span></p>
                  <time>{notice.time}</time>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.theirs}>
            <SignPhone quote={quote} sent={sent} opened={step >= 1} drawn={step >= 2} ready={step >= 3} signed={signed} />
          </div>
        </div>
      </div>
      <p className={s.action}><TrialLink source="send-trial" primary /></p>
    </Section>
  );
}
