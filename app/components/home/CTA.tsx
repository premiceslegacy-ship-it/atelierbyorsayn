import type { PointerEvent } from "react";
import { ArrowRight } from "lucide-react";
import { buildPricingSignupUrl, TRIAL_DAYS } from "../../data/site";
import { ConversionLink } from "../ConversionLink";
import styles from "./CTA.module.css";

/** La lumière suit le doigt sur le seul bouton qui engage. */
function follow(event: PointerEvent<HTMLAnchorElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
}

export function TrialLink({ source, primary = false, night = false }: { source: string; primary?: boolean; night?: boolean }) {
  return (
    <ConversionLink
      className={primary ? `${styles.primary} ${night ? styles.night : ""}` : styles.textLink}
      href={buildPricingSignupUrl("pro")}
      source={source}
      tier="pro"
      preserveUtm
      onPointerMove={primary ? follow : undefined}
    >
      Essayer {TRIAL_DAYS} jours, sans carte<ArrowRight aria-hidden="true" />
    </ConversionLink>
  );
}
