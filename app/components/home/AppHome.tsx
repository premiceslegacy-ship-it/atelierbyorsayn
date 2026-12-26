import { IPhone } from "./IPhone";
import { useDepth } from "./useDepth";
import s from "./AppHome.module.css";

const ALT = "L’accueil d’Atelier : deux points à suivre, la dictée « Dis ce que tu as à chiffrer », le suivi des devis et le planning du jour. Données d’exemple.";
/** Un pixel transparent : la version qu'un écran n'affiche pas ne se télécharge pas. */
const NONE = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

/**
 * Un seul visuel : l'accueil réel de l'app, capturé tel quel. Il est posé en perspective devant une plaque de
 * verre, deux de ses blocs se détachent du plan (découpes de la même capture), et le bas fond dans le papier.
 */
export function AppHome() {
  const ref = useDepth<HTMLDivElement>();
  return (
    <div ref={ref} className={s.stage}>
      {/* Le bas de la fenêtre fond exprès dans le papier. */}
      <div className={s.window} data-cadre-ouvert="">
        <span className={s.glass} aria-hidden="true" />
        <picture>
          <source media="(max-width: 760px)" srcSet={NONE} />
          <img className={s.screen} src="/images/home/app-accueil-1600.webp" srcSet="/images/home/app-accueil-1200.webp 1200w, /images/home/app-accueil-1600.webp 1600w, /images/home/app-accueil-2400.webp 2400w" sizes="(max-width: 1244px) 92vw, 1120px" width="1440" height="900" alt={ALT} fetchPriority="high" />
        </picture>
        <img className={`${s.lift} ${s.dictation}`} src="/images/home/plan-dictee.webp" width="2080" height="136" alt="" loading="lazy" decoding="async" />
        <img className={`${s.lift} ${s.invoiced}`} src="/images/home/plan-facture.webp" width="796" height="612" alt="" loading="lazy" decoding="async" />
      </div>
      <div className={s.handheld}>
        <IPhone time="9:41" className={s.phone}>
          <picture>
            <source media="(min-width: 761px)" srcSet={NONE} />
            <img className={s.screenshot} src="/images/home/app-accueil-mobile-804.webp" srcSet="/images/home/app-accueil-mobile-804.webp 804w, /images/home/app-accueil-mobile-1206.webp 1206w" sizes="270px" width="402" height="812" alt={ALT} fetchPriority="high" />
          </picture>
        </IPhone>
        <img className={`${s.lift} ${s.dictationPhone}`} src="/images/home/plan-dictee-mobile.webp" width="740" height="136" alt="" loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
