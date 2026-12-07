import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, MessageCircle, MousePointerClick } from "lucide-react";
import { buildWhatsAppUrl } from "../data/site";
import { ConversionLink } from "./ConversionLink";
import { ProofInvoicesVisual } from "./proof/ProofInvoicesVisual";
import { ProofCalendarVisual } from "./proof/ProofCalendarVisual";
import { ProofTimeVisual } from "./proof/ProofTimeVisual";
import { ProofQuoteVisual } from "./proof/ProofQuoteVisual";

type Stat = {
  id: string;
  visual: (props: { active: boolean }) => ReactNode;
  label: string;
  value: string;
  featured?: boolean;
  hint: string;
};

const stats: Stat[] = [
  {
    id: "impayes",
    visual: ProofInvoicesVisual,
    value: "Relances",
    featured: true,
    hint: "Explorez l'illustration des factures",
    label: "Repérez les factures en retard.",
  },
  {
    id: "delai",
    visual: ProofCalendarVisual,
    value: "Échéances",
    hint: "Explorez le calendrier d'exemple",
    label: "Retrouvez les dates de paiement.",
  },
  {
    id: "temps",
    visual: ProofTimeVisual,
    value: "Relecture",
    hint: "Parcourez les points de contrôle du devis",
    label: "Vérifiez prix, quantités et TVA.",
  },
  {
    id: "devis",
    visual: ProofQuoteVisual,
    value: "Devis",
    hint: "Explorez la démonstration du devis",
    label: "Préparez un brouillon depuis le brief.",
  },
];

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /** rootMargin réduit la zone de déclenchement au tiers central du viewport ; threshold exige que 30 % de la carte y soit déjà, pour que l'animation soit vue plutôt que déjà terminée. */
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } }, { rootMargin: "-20% 0px -20% 0px", threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}


function ProofCard({ stat, index }: { stat: Stat; index: number }) {
  const { ref, inView } = useInView<HTMLElement>();
  const Visual = stat.visual;
  return (
    <article
      className={`proof-card ${stat.featured ? "proof-card--featured" : ""} ${inView ? "is-visible" : ""}`}
      style={{ transitionDelay: inView ? `${index * 90}ms` : "0ms" }}
      ref={ref}
    >
      <div className="proof-card__visual">
        <Visual active={inView} />
        <p className="pf-hint"><MousePointerClick aria-hidden="true" />{stat.hint}</p>
      </div>
      <div className="proof-card__body">
        <strong>{stat.value}</strong>
        <span className="proof-card__label">{stat.label}</span>
      </div>
    </article>
  );
}

export function ProofStrip({ onWhatsAppClick }: { onWhatsAppClick?: () => void } = {}) {
  return (
    <section id="resultats" className="proof-band" aria-label="Exemples de suivi dans Atelier">
      <div className="proof-band__heading">
        <h2>De la visite au suivi du règlement.</h2>
        <p>Explorez les exemples de devis, de factures et d'échéances. Les données de ces maquettes sont fictives.</p>
      </div>
      <div className="proof-band__grid">
        {stats.map((stat, index) => <ProofCard stat={stat} index={index} key={stat.id} />)}
      </div>
      <p className="proof-band__disclaimer">Les actions de ces exemples ne transmettent ni message ni document. Aucun gain de temps ni résultat financier n'est garanti.</p>
      <div className="proof-band__actions">
        <Link className="button button--primary" to="#tarifs">Retrouver mes soirées <ArrowRight aria-hidden="true" /></Link>
        {onWhatsAppClick ? (
          <button type="button" className="button button--dark" onClick={onWhatsAppClick}>
            <MessageCircle aria-hidden="true" /> Poser une question
          </button>
        ) : (
          <ConversionLink className="button button--dark" href={buildWhatsAppUrl(undefined, "proof-band")} source="proof-band" target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Poser une question
          </ConversionLink>
        )}
      </div>
    </section>
  );
}
