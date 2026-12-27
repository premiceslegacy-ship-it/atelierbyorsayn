import type { ReactNode, Ref } from "react";
import s from "./IPhone.module.css";

/** iPhone officiel (Product Bezel, écran transparent) ; l'écran est rendu dessous, avec sa barre d'état. */
export function IPhone({ ref, time, label, background, className = "", children }: { ref?: Ref<HTMLDivElement>; time: string; label?: string; background?: string; className?: string; children: ReactNode }) {
  return (
    <div ref={ref} className={`${s.phone} ${className}`} role={label ? "img" : undefined} aria-label={label}>
      <div className={s.screen} style={background ? { background } : undefined} aria-hidden={label ? "true" : undefined}>
        <div className={s.status} aria-hidden="true"><b>{time}</b><span><i /><i /></span></div>
        {children}
      </div>
      <img className={s.frame} src="/images/home/iphone-18-pro-720.webp" alt="" width="720" height="1472" decoding="async" />
    </div>
  );
}
