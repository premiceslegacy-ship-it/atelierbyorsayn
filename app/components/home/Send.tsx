import { mountLiquidLens } from "../../lib/liquidGlass";
import { euro, type MartinQuote } from "./demo";
import { Section } from "./Section";
import { SignPhone } from "./SignPhone";
import { SIGNATURE } from "./signature";
import { TrialLink } from "./CTA";
import { useScene } from "./useScene";
import s from "./Send.module.css";

/** Réception, ouverture, tracé (1,4 s), validation, confirmation, notification, planning. */
const TIMING = [750, 900, 1600, 500, 600, 800];

export function Send({ quote }: { quote: MartinQuote }) {
  const { ref: sceneRef, step, replay } = useScene(TIMING, true);
  const sent = step >= 0;
  const signed = step >= 4;
  const total = euro(quote.total);
  const notices = [
    { step: 0, time: "12:14", title: "Devis reçu", text: quote.client },
    { step: 5, time: "18:32", title: `${quote.client} a signé`, text: `${total} TTC` },
    { step: 6, time: "18:33", title: "Chantier planifié", text: "Lundi 28 décembre, 8 h" },
  ];
  return (
    <Section id="envoyer" title={<>Vous envoyez. <span>Le client signe sur son téléphone.</span></>}>
      <div className={s.stage}>
        <div ref={sceneRef} className={s.scene} data-sent={sent || undefined} data-signed={signed || undefined}>
          <div className={s.paper}>
            <div className={s.document}>
              <div className={s.head}>
                <img src="/images/home/ico-pdf-ambre.webp" alt="" width="249" height="320" loading="lazy" />
                <div>Devis<small>DEV-2026-001</small></div>
              </div>
              <p>{quote.client}<small>{quote.title}</small></p>
              <div className={s.lines}>
                {quote.lines.map((line) => <p key={line.label}>{line.short ?? line.label}<b>{euro(line.amount)}</b></p>)}
                <p>TVA 10 %<b>{euro(quote.tax)}</b></p>
              </div>
              <p className={s.total}>Total TTC<b>{total}</b></p>
              <div className={s.seal}>
                {signed ? <svg viewBox="0 0 172 46" aria-label="Signature de Sophie Martin" role="img"><path d={SIGNATURE} /></svg> : <span>{sent ? "Envoyé" : "À signer"}</span>}
              </div>
            </div>
          </div>
          <div className={s.sequence}>
            <div className={s.flight} aria-hidden="true">
              <svg viewBox="0 0 400 180" fill="none">
                <path d="M-12 135C55 134 107 49 76 43S76 162 178 98S295 5 417 59" stroke="#ffcc7b" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 10" />
                <g className={s.plane}>
                  <defs>
                    <linearGradient id="wing" x2=".36" y2="1"><stop stopColor="#fff3ce" /><stop offset="1" stopColor="#ffad2a" /></linearGradient>
                    <linearGradient id="fold" x2=".88" y2="1"><stop stopColor="#fff8e4" /><stop offset="1" stopColor="#fc8c0b" /></linearGradient>
                  </defs>
                  <path fill="#d7750c" d="M124 76 289 21 191 152 175 100Z" />
                  <path fill="#8b3c05" d="M191 152 205 100 232 115Z" />
                  <path fill="url(#wing)" stroke="#fff0c1" d="M124 76 289 21 175 100Z" />
                  <path fill="url(#fold)" stroke="#ffe2a3" d="M198 106 289 21 251 131Z" />
                  <path fill="#ffb440" d="M191 152 198 106 289 21 202 108Z" />
                </g>
              </svg>
            </div>
            <button type="button" className={s.review} onClick={replay} disabled={sent && step !== Infinity}>
              {!sent ? "Vérifier et envoyer" : step === Infinity ? "Rejouer l’envoi" : "Devis envoyé"}
            </button>
            <small className="sr-only">Démonstration sans envoi réel</small>
            <ul className={s.notices} aria-live="polite">
              {notices.map((notice) => step >= notice.step && (notice.step !== 0 || step < 5) && (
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
