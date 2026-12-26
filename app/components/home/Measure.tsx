import { useCallback, useEffect, useRef, useState } from "react";
import { MARTIN_QUOTE, euro } from "./demo";
import { Section } from "./Section";
import s from "./Measure.module.css";

const [REMOVAL, SHOWER] = MARTIN_QUOTE.lines;
/** Mur de 2,50 m de haut, faïence à 110 € le m², TVA à 10 % : à 4,80 m le devis est celui de la démonstration. */
const HEIGHT = 2.5;
const TILE = 110;
const PX_PER_CM = 4;
const metres = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Ruban jaune lu à la bouche du mètre : un trait par centimètre, un chiffre tous les dix. */
function drawTape(canvas: HTMLCanvasElement, length: number) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(width * ratio)) { canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio); }
  const c = canvas.getContext("2d");
  if (!c) return;
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  c.clearRect(0, 0, width, height);
  const at = (cm: number) => width - (length - cm) * PX_PER_CM;
  const metal = c.createLinearGradient(0, 0, 0, height);
  for (const [stop, color] of [[0, "#b98a00"], [0.07, "#ffd21f"], [0.4, "#ffe25a"], [0.62, "#fccb12"], [0.93, "#eab000"], [1, "#8f6a00"]] as const) metal.addColorStop(stop, color);
  c.fillStyle = metal;
  c.fillRect(Math.max(0, at(0)), 0, width, height);
  c.fillStyle = "#1a1710";
  c.textAlign = "center";
  c.font = "600 15px Geist, sans-serif";
  for (let cm = Math.max(0, Math.floor(length - width / PX_PER_CM)); cm <= Math.ceil(length); cm++) {
    const x = at(cm);
    const tick = cm % 10 === 0 ? 18 : cm % 5 === 0 ? 12 : 7;
    c.globalAlpha = cm % 10 === 0 ? 1 : 0.7;
    c.fillRect(x - 0.5, 0, 1, tick);
    c.globalAlpha = 1;
    if (cm % 10 === 0 && cm > 0) c.fillText(String(cm), x, 36);
  }
}

export function Measure() {
  const [length, setLength] = useState(480);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; from: number } | null>(null);
  const draw = useCallback(() => canvas.current && drawTape(canvas.current, length), [length]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvas.current) observer.observe(canvas.current);
    return () => observer.disconnect();
  }, [draw]);

  const area = (length / 100) * HEIGHT;
  const tiling = Math.round(area * TILE * 100) / 100;
  const total = Math.round((REMOVAL.amount + SHOWER.amount + tiling) * 1.1 * 100) / 100;

  return (
    <Section name="Chiffrer" title={<>Tirez le mètre. <span>Le devis suit.</span></>}>
      <div className={s.stage}>
        <div
          className={s.tape}
          onPointerDown={(event) => { drag.current = { x: event.clientX, from: length }; event.currentTarget.setPointerCapture(event.pointerId); }}
          onPointerMove={(event) => { if (drag.current) setLength(Math.min(640, Math.max(200, Math.round(drag.current.from + (event.clientX - drag.current.x) / PX_PER_CM)))); }}
          onPointerUp={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
        >
          <canvas ref={canvas} aria-hidden="true" />
          <img src="/kit/metre.webp" alt="" width="560" height="560" loading="lazy" draggable={false} />
          <input type="range" min={200} max={640} value={length} onChange={(event) => setLength(Number(event.target.value))} aria-label="Longueur du mur, en centimètres" aria-valuetext={`${metres.format(length / 100)} mètres, total ${euro(total)}`} />
        </div>
        <p className={s.reading} aria-hidden="true">{metres.format(length / 100)}<small>m de mur</small></p>
        <div className={s.sheet}>
          <dl>
            <div><dt>{REMOVAL.short}</dt><dd>{euro(REMOVAL.amount)}</dd></div>
            <div><dt>Receveur et paroi</dt><dd>{euro(SHOWER.amount)}</dd></div>
            <div data-live><dt>Faïence, {metres.format(area)} m²</dt><dd>{euro(tiling)}</dd></div>
            <div data-total><dt>Total TTC</dt><dd>{euro(total)}</dd></div>
          </dl>
        </div>
      </div>
    </Section>
  );
}
