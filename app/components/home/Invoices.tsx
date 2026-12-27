import { euro, type MartinQuote } from "./demo";
import { Section } from "./Section";
import s from "./Invoices.module.css";

const ALLOCATIONS = [
  { job: "Cuisine", amount: 600 },
  { job: "Salle de bain", amount: 400 },
];

export function Invoices({ quote }: { quote: MartinQuote }) {
  return (
    <Section id="factures" title={<>Du devis à la facture, <span>sans tout retaper.</span></>}>
      <div className={s.grid}>
        <article className={`${s.card} ${s.einvoice}`}>
          <h3>La facture <span>au format Factur-X.</span></h3>
          <p>PDF et XML prêts. Connexion à Super PDP incluse, avec votre accord.</p>
          <figure className={s.documents} aria-label={`Facture de ${quote.client} établie à partir du devis`}>
            <div className={s.quote}><b>Devis</b> DEV-2026-001</div>
            <div className={s.invoice}>
              <div className={s.heading}><b>Facture</b> FAC-2026-014</div>
              <p>{quote.client}</p>
              <dl>
                <div><dt>Total HT</dt><dd>{euro(quote.section)}</dd></div>
                <div><dt>TVA</dt><dd>{euro(quote.tax)}</dd></div>
                <div className={s.total}><dt>{quote.totalLabel}</dt><dd>{euro(quote.total)}</dd></div>
              </dl>
            </div>
          </figure>
          <div className={s.reform}>
            <p>Facturation entre entreprises en France : calendrier des TPE et PME assujetties à la TVA.</p>
            <dl>
              <div><dt>Recevoir depuis le</dt><dd><time dateTime="2026-09-01">1<sup>er</sup> septembre 2026</time></dd></div>
              <div><dt>Émettre à partir du</dt><dd><time dateTime="2027-09-01">1<sup>er</sup> septembre 2027</time></dd></div>
            </dl>
          </div>
        </article>

        <article className={`${s.card} ${s.split}`}>
          <h3>Un achat, <span>deux chantiers.</span></h3>
          <p>Répartissez les achats pour connaître le coût réel de chaque chantier.</p>
          <div className={s.flow}>
            <figure className={s.source}>
              <img src="/images/home/ico-pdf-ambre.webp" alt="" width="249" height="320" loading="lazy" />
              <figcaption>Facture fournisseur<b>1 000 € HT</b></figcaption>
            </figure>
            <svg className={s.branches} viewBox="0 0 200 92" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="repartition-ambre" x2="0" y2="1">
                  <stop stopColor="#ffc77d" /><stop offset=".5" stopColor="#ff9f1c" /><stop offset="1" stopColor="#ba5900" />
                </linearGradient>
              </defs>
              <path d="M92 0 C92 56 50 26 50 92" strokeWidth="18" />
              <path d="M111 0 C111 56 150 26 150 92" strokeWidth="12" />
            </svg>
            <div className={s.folders}>
              {ALLOCATIONS.map(({ job, amount }) => (
                <figure key={job}>
                  <div className={s.folder}>
                    <img src="/images/home/ico-folder-ambre.webp" alt="" width="320" height="274" loading="lazy" />
                    <b>{amount} €</b>
                  </div>
                  <figcaption>{job}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
