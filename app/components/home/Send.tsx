import { useEffect, useRef, useState } from "react";
import { MARTIN_QUOTE, euro } from "./demo";
import { Section } from "./Section";
import s from "./Send.module.css";

const NOTICES = [
  { time: "12:14", title: "Devis envoyé", text: "Sophie Martin, salle de bain" },
  { time: "18:32", title: "Sophie Martin a signé", text: euro(MARTIN_QUOTE.total) },
  { time: "18:33", title: "Chantier planifié", text: "Lundi 7, 8 h, Marc" },
] as const;

const SIGNATURE = "M6 34c9-18 17-27 22-25 6 3-9 30-3 31 7 2 18-25 25-23 5 2-6 19 0 20 6 0 12-13 18-13 5 0-1 11 4 12 6 1 12-9 18-10 5 0 3 8 9 7 9-1 17-12 27-12 7 0 7 6 17 4 8-1 15-6 25-9";

/** Vrai quand la scène est regardée : les nouvelles arrivent et la signature se trace. */
function useSeen() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); observer.disconnect(); } }, { threshold: 0.35 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, seen };
}

export function Send() {
  const { ref, seen } = useSeen();
  return (
    <Section id="produit" name="Envoyer" title={<>Parti du chantier. <span>Signé le soir.</span></>}>
      <div ref={ref} className={s.grid} data-seen={seen || undefined}>
        <figure className={s.photo}>
          <img src="/images/hero-chantier-v2.webp" alt="Un artisan regarde son téléphone sur un chantier." loading="lazy" decoding="async" />
          <ul>
            {NOTICES.map((notice) => (
              <li key={notice.title}>
                <img src="/logo-atelier-mark-blanc.svg" alt="" width="40" height="40" />
                <p><b>{notice.title}</b><span>{notice.text}</span></p>
                <time>{notice.time}</time>
              </li>
            ))}
          </ul>
        </figure>
        <div className={s.signed}>
          <article className={s.sheet} aria-label="Devis signé, exemple">
            <p className={s.client}>Sophie Martin<small>Devis DEV-2026-001</small></p>
            <p className={s.total}>{euro(MARTIN_QUOTE.total)}</p>
            <div className={s.sign}>
              <svg viewBox="0 0 172 46" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d={SIGNATURE} pathLength={1} /></svg>
            </div>
            <p className={s.stamp}>Signé</p>
          </article>
        </div>
      </div>
    </Section>
  );
}
