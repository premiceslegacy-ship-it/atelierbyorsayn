import { useCallback, useEffect, useRef, useState } from "react";

// The server and reduced-motion visitors see the complete scene. Only a visible
// scene owns a timer, and leaving the viewport settles it without auto-replay.
export function useScene(delays: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const started = useRef(false);
  const [step, setStep] = useState(Infinity);

  const finish = useCallback(() => {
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
      if (entry.intersectionRatio >= .25 && !started.current) replay();
      else if (!entry.isIntersecting) finish();
    }, { threshold: [0, .25] });
    observer.observe(ref.current!);
    motion.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", finish);
      window.clearTimeout(timer.current);
    };
  }, [finish, replay]);

  return { ref, step, replay };
}
