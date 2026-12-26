import { useEffect, useRef } from "react";

/**
 * Profondeur douce. Sur l'élément : --mx et --my (pointeur, -1 à 1) et --sc (défilement : 1 sous l'écran, 0 centré,
 * -1 au-dessus). Les plans s'en servent avec des amplitudes différentes. Rien hors écran ni en mouvement réduit.
 */
export function useDepth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let visible = false;
    let mx = 0;
    let my = 0;
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));
    const paint = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const sc = clamp((box.top + box.height / 2 - window.innerHeight / 2) / ((window.innerHeight + box.height) / 2));
      element.style.setProperty("--sc", sc.toFixed(3));
      element.style.setProperty("--mx", mx.toFixed(3));
      element.style.setProperty("--my", my.toFixed(3));
    };
    const ask = () => { if (visible && !frame) frame = requestAnimationFrame(paint); };
    const point = (event: PointerEvent) => {
      if (!visible || event.pointerType === "touch") return;
      mx = clamp((event.clientX / window.innerWidth) * 2 - 1);
      my = clamp((event.clientY / window.innerHeight) * 2 - 1);
      ask();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; ask(); });
    observer.observe(element);
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("pointermove", point, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("pointermove", point);
    };
  }, []);
  return ref;
}
