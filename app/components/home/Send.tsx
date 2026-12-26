import { MARTIN_QUOTE, euro } from "./demo";
import { Section } from "./Section";
import { SignPhone } from "./SignPhone";
import { IPhone } from "./IPhone";
import { TrialLink } from "./CTA";
import { useSeen } from "./useSeen";
import { useDepth } from "./useDepth";
import s from "./Send.module.css";

const NOTICES = [
  { time: "12:14", title: "Devis envoyé", text: "Sophie Martin, salle de bain" },
  { time: "18:32", title: "Sophie Martin a signé", text: euro(MARTIN_QUOTE.total) },
  { time: "18:33", title: "Chantier planifié", text: "Lundi 7, 8 h, Marc" },
] as const;

/** Deux téléphones face à face : le vôtre envoie, celui du client signe ; la nouvelle passe entre les deux. */
export function Send() {
  const { ref: seenRef, seen } = useSeen<HTMLDivElement>();
  const depth = useDepth<HTMLDivElement>();
  return (
    <Section id="envoyer" title={<>Parti du chantier, <span>signé le soir sur le téléphone de votre client.</span></>}>
      <div ref={depth} className={s.stage}>
        <div ref={seenRef} className={s.scene} data-seen={seen || undefined}>
          <div className={s.mine}>
            <IPhone time="12:14" background="#f2f1f6" label="L’app Atelier sur votre iPhone : le devis DEV-2026-001 de Sophie Martin, 4 675,00 €, avec le bouton « Envoyer le devis ».">
              <img src="/images/home/devis-mobile.webp" width="390" height="788" alt="" loading="lazy" decoding="async" />
            </IPhone>
          </div>
          <ul className={s.notices}>
            {NOTICES.map((notice) => (
              <li key={notice.title}>
                <i className={s.lens} data-liquid="" data-vl-flou="10" data-vl-teinte="rgba(248,247,243,.9)" aria-hidden="true" />
                <img src="/icon_meta-48.png" alt="" width="40" height="40" />
                <p><b>{notice.title}</b><span>{notice.text}</span></p>
                <time>{notice.time}</time>
              </li>
            ))}
          </ul>
          <div className={s.theirs}>
            <SignPhone />
          </div>
        </div>
      </div>
      <p className={s.action}><TrialLink source="send-trial" primary /></p>
    </Section>
  );
}
