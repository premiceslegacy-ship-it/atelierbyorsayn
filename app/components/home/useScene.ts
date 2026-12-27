import { useCallback, useEffect, useRef, useState } from "react";

// Auto scenes render complete for SSR. Manual ones wait at -1 until validation,
// even in reduced motion. Leaving a running scene settles it without replay.
export function useScene(delays: readonly number[], manual = false) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const started = useRef(false);
  const [step, setStep] = useState(manual ? -1 : Infinity);

  const finish = useCallback(() => {
    if (!started.current) return;
    window.clearTimeout(timer.current);
    setStep(Infinity);
  }, []);

  const replay = useCallback(() => {
    started.current = true;
    window.clearTimeout(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(Infinity);
      return;
    }
    function advance(next: number) {
      if (next === delays.length) {
        setStep(Infinity);
        return;
      }
      setStep(next);
      timer.current = window.setTimeout(() => advance(next + 1), delays[next]);
    }
    advance(0);
  }, [delays]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!manual && entry.intersectionRatio >= .25 && !started.current) replay();
      else if (!entry.isIntersecting) finish();
    }, { threshold: [0, .25] });
    observer.observe(ref.current!);
    motion.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", finish);
      window.clearTimeout(timer.current);
    };
  }, [finish, replay, manual]);

  return { ref, step, replay };
}
