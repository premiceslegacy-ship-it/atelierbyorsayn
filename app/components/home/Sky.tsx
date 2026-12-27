import { useEffect, useRef } from "react";
import styles from "./Sky.module.css";

type Scene = { arrete: () => void };
declare global {
  interface Window {
    VIV?: { scene: (canvas: HTMLCanvasElement, name: "aube", options: Record<string, number | boolean>) => Scene | null };
  }
}

/** Moteur de scènes du kit Objet Vivant : une seule balise, seulement côté navigateur. */
function withEngine(run: () => void) {
  if (window.VIV) {
    run();
    return;
  }
  let script = document.querySelector<HTMLScriptElement>("script[data-viv]");
  if (!script) {
    script = document.createElement("script");
    script.src = "/kit/vivant.js";
    script.async = true;
    script.dataset.viv = "";
    document.head.append(script);
  }
  script.addEventListener("load", run, { once: true });
  return () => script.removeEventListener("load", run);
}

/** Une pose du ciel Objet Vivant, repeinte au redimensionnement, jamais en continu. */
export function Sky({ horizon, className = "" }: { horizon: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let scene: Scene | null = null;
    const unsubscribe = withEngine(() => {
      if (!canvas.current) return;
      scene = window.VIV?.scene(canvas.current, "aube", { horizon, courbe: 0.16, pas: 5, halo: 0.8, depart: 8, manuel: true }) ?? null;
    });
    return () => {
      unsubscribe?.();
      scene?.arrete();
    };
  }, [horizon]);

  return (
    <div className={`${styles.sky} ${className}`} style={{ ["--h" as string]: `${(1 - horizon) * 100}%` }} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
