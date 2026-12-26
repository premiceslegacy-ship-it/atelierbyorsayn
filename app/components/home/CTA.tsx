import { ArrowRight } from "lucide-react";
import { buildPricingSignupUrl, TRIAL_DAYS } from "../../data/site";
import { ConversionLink } from "../ConversionLink";
import styles from "./CTA.module.css";

export function TrialLink({ source, primary = false }: { source: string; primary?: boolean }) {
  return (
    <ConversionLink
      className={primary ? styles.primary : styles.textLink}
      href={buildPricingSignupUrl("pro")}
      source={source}
      tier="pro"
      preserveUtm
    >
      Essayer {TRIAL_DAYS} jours, sans carte<ArrowRight aria-hidden="true" />
    </ConversionLink>
  );
}
