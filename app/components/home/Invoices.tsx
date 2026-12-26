import { euro, type MartinQuote } from "./demo";
import { Section } from "./Section";
import { useSeen } from "./useSeen";
import { useDepth } from "./useDepth";
import s from "./Invoices.module.css";

const REFORM = [
  { month: "SEPT.", year: "2026", action: "Recevoir" },
  { month: "SEPT.", year: "2027", action: "Émettre" },
] as const;

/** La facture sort en PDF avec son XML Factur-X ; l'achat se répartit entre deux chantiers. */
export function Invoices({ quote }: { quote: MartinQuote }) {
  const { ref, seen } = useSeen<HTMLDivElement>();
  const depth = useDepth<HTMLDivElement>();
  return (
    <Section id="factures" title={<>La facture suit le devis, <span>avec le bon format.</span></>}>
      <div ref={(node) => { ref.current = node; depth.current = node; }} className={s.grid} data-seen={seen || undefined}>
        <article className={`${s.card} ${s.facturx}`}>
          <div className={s.document}>
            <img className={s.aura} src="/images/home/ico-pdf-ambre.webp" alt="" aria-hidden="true" width="249" height="320" loading="lazy" />
            <img className={s.pdf} src="/images/home/ico-pdf-ambre.webp" alt="Facture au format PDF" width="249" height="320" loading="lazy" decoding="async" />
            <span className={s.badge}>Factur-X</span>
          </div>
          <div className={s.facts}>
            <h3>Prête pour la réforme, <span>en PDF et XML Factur-X.</span></h3>
            <p className={s.number}>{quote.client} · FAC-2026-014<b>{euro(quote.total)}</b>TTC · Devis DEV-2026-001</p>
            <ul aria-label="Calendrier de la facturation électronique pour les TPE">
              {REFORM.map((step) => (
                <li key={step.year}>
                  <span className={s.calendar}><b>{step.month}</b><strong>{step.year}</strong></span>
                  {step.action}
                </li>
              ))}
            </ul>
            <p className={s.note}>Connexion à Super PDP incluse dans toutes les offres.</p>
          </div>
        </article>

        <article className={`${s.card} ${s.split}`}>
          <h3>Autre exemple : <span>un achat, deux chantiers.</span></h3>
          <div className={s.flow} role="img" aria-label="La facture plomberie-rhone.pdf de 1 000 € HT est répartie : 600 € sur la cuisine, 400 € sur la salle de bain.">
            <figure className={s.source}>
              <img src="/images/home/ico-pdf.webp" alt="" width="249" height="320" loading="lazy" />
              <figcaption>plomberie-rhone.pdf<b>1 000 € HT</b></figcaption>
            </figure>
            <svg className={s.wires} viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M100 0 C 100 34, 50 22, 50 60" pathLength={1} />
              <path d="M100 0 C 100 34, 150 22, 150 60" pathLength={1} />
            </svg>
            <div className={s.folders}>
              <figure><img src="/images/home/ico-folder-ambre.webp" alt="" width="320" height="274" loading="lazy" /><figcaption>Cuisine<b>600 €</b></figcaption></figure>
              <figure><img src="/images/home/ico-folder-ambre.webp" alt="" width="320" height="274" loading="lazy" /><figcaption>Salle de bain<b>400 €</b></figcaption></figure>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
