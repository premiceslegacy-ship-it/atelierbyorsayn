import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MARTIN_QUOTE, euro } from "./demo";
import { Section } from "./Section";
import { useDepth } from "./useDepth";
import s from "./Measure.module.css";

const [REMOVAL, SHOWER] = MARTIN_QUOTE.lines;
/** Mur de 2,50 m de haut, faïence à 110 € le m², TVA à 10 % : à 4,80 m le devis est celui de la démonstration. */
const HEIGHT = 2.5;
const TILE = 110;
/** Le plan montre jusqu'à 6,40 m de mur. */
const MIN = 200;
const MAX = 640;
const METRES = [1, 2, 3, 4, 5, 6];
const metres = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Moment de la prise (rendu 3D maison) : le carrelage avance de gauche à droite avec le mètre. */
const moment = (length: number) => 0.3 + ((length - MIN) / (MAX - MIN)) * 1.02;

export function Measure() {
  const [length, setLength] = useState(480);
  const tape = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const drag = useRef<{ x: number; from: number } | null>(null);
  const depth = useDepth<HTMLDivElement>();

  const area = (length / 100) * HEIGHT;
  const tiling = Math.round(area * TILE * 100) / 100;
  const total = Math.round((REMOVAL.amount + SHOWER.amount + tiling) * 1.1 * 100) / 100;

  // La prise ne se charge qu'à l'approche, puis suit le mètre image par image.
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.preload = "auto";
      element.load();
      observer.disconnect();
    }, { rootMargin: "600px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const seek = () => { element.currentTime = moment(length); };
    if (element.readyState >= 1) seek();
    else element.addEventListener("loadedmetadata", seek, { once: true });
    return () => element.removeEventListener("loadedmetadata", seek);
  }, [length]);

  return (
    <Section id="chiffrer" title={<>Tirez le mètre, <span>le devis suit.</span></>}>
      <div ref={depth} className={s.scene}>
        <div
          className={s.room}
          style={{ "--p": `${(length / MAX) * 100}%` } as CSSProperties}
          onPointerDown={(event) => { drag.current = { x: event.clientX, from: length }; event.currentTarget.setPointerCapture(event.pointerId); }}
          onPointerMove={(event) => {
            if (!drag.current || !tape.current) return;
            const cm = drag.current.from + ((event.clientX - drag.current.x) / tape.current.clientWidth) * MAX;
            setLength(Math.min(MAX, Math.max(MIN, Math.round(cm))));
          }}
          onPointerUp={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
        >
          <video ref={video} className={s.wall} muted playsInline preload="none" poster="/images/home/mur.webp" aria-hidden="true" tabIndex={-1}>
            <source src="/images/home/mur-960.mp4" type="video/mp4" media="(max-width: 760px)" />
            <source src="/images/home/mur-1280.mp4" type="video/mp4" />
          </video>
          <p className={s.reading} aria-hidden="true">{metres.format(length / 100)} m<small>Mur de 2,50 m, faïence à 110 € le m²</small></p>
          <div ref={tape} className={s.tape} aria-hidden="true">
            <div className={s.ribbon}>{METRES.map((m) => <span key={m} style={{ left: `${(m * 100 / MAX) * 100}%` }}>{m} m</span>)}</div>
            <img src="/kit/metre.webp" alt="" width="560" height="560" loading="lazy" draggable={false} />
          </div>
          <input type="range" min={MIN} max={MAX} value={length} onChange={(event) => setLength(Number(event.target.value))} aria-label="Longueur du mur, en centimètres" aria-valuetext={`${metres.format(length / 100)} mètres, total ${euro(total)}`} />
        </div>
        <div className={s.sheet}>
          <p className={s.source}><img src="/images/home/ico-xlsx-ambre.webp" alt="" width="249" height="320" loading="lazy" /><span>Vos prix<small>Tarifs.xlsx, exemple</small></span></p>
          <dl>
            <div><dt>{REMOVAL.short}</dt><dd>{euro(REMOVAL.amount)}</dd></div>
            <div><dt>Receveur et paroi</dt><dd>{euro(SHOWER.amount)}</dd></div>
            <div data-live><dt>Faïence, {metres.format(area)} m²</dt><dd>{euro(tiling)}</dd></div>
            <div><dt>TVA 10 %</dt><dd>{euro(Math.round((total - total / 1.1) * 100) / 100)}</dd></div>
            <div data-total><dt>Total TTC</dt><dd>{euro(total)}</dd></div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
