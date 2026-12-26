import { useEffect, useRef } from "react";
import styles from "./Sky.module.css";

type Scene = { regle: (options: Record<string, number>) => void; arrete: () => void };
declare global {
  interface Window {
    VIV?: { scene: (canvas: HTMLCanvasElement, name: "aube", options: Record<string, number>) => Scene | null };
  }
}

/** Moteur de scènes du kit Objet Vivant : une seule balise, seulement côté navigateur. */
function withEngine(run: () => void) {
  if (window.VIV) return run();
  let script = document.querySelector<HTMLScriptElement>("script[data-viv]");
  if (!script) {
    script = document.createElement("script");
    script.src = "/kit/vivant.js";
    script.async = true;
    script.dataset.viv = "";
    document.head.append(script);
  }
  script.addEventListener("load", run, { once: true });
}

/**
 * Le ciel d'un jour de chantier. `horizon` est la hauteur de la bascule nuit / jour (0 en bas, 1 en haut) :
 * l'heure racontée par la page la règle. Sans WebGL, le dégradé CSS du même ciel reste en place.
 */
export function Sky({ horizon, className = "" }: { horizon: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const shown = useRef(horizon);

  useEffect(() => {
    let gone = false;
    withEngine(() => {
      if (gone || !canvas.current) return;
      scene.current = window.VIV?.scene(canvas.current, "aube", { horizon: shown.current, courbe: 0.16, pas: 5, halo: 0.8 }) ?? null;
    });
    return () => {
      gone = true;
      scene.current?.arrete();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    const from = shown.current;
    if (from === horizon) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown.current = horizon;
      scene.current?.regle({ horizon });
      return;
    }
    let frame = 0;
    const start = performance.now();
    const move = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      shown.current = from + (horizon - from) * (1 - (1 - t) ** 3);
      scene.current?.regle({ horizon: shown.current });
      if (t < 1) frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [horizon]);

  return (
    <div className={`${styles.sky} ${className}`} style={{ ["--h" as string]: `${(1 - horizon) * 100}%` }} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
