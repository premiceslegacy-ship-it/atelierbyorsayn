import { useEffect } from "react";
import { applyLiquidGlass } from "./liquidGlass";

/** Applique le verre liquide aux notifications de la page, et le recalcule au redimensionnement. */
export function useLiquidGlass() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches) return;
    let timer = 0;
    const run = () => { window.clearTimeout(timer); timer = window.setTimeout(() => applyLiquidGlass(document), 120); };
    run();
    void document.fonts?.ready.then(run);
    window.addEventListener("resize", run);
    return () => { window.clearTimeout(timer); window.removeEventListener("resize", run); };
  }, []);
}
