import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { metiers } from "@legacy/data/metiers";
import { ImportScene } from "./Scenes";
import s from "./Trades.module.css";

/** Une entrée par métier, avec le chantier que l’on retrouve à l’ouverture. */
export function Trades() {
  return (
    <div className={s.trades}>
      <section className={s.card} aria-labelledby="catalogue-title">
        <div className={s.scene} role="img" aria-label="Exemple de catalogue repris depuis Tarifs.xlsx et les anciens devis : faïence murale à 110 € le m².">
          <ImportScene />
        </div>
        <div className={s.copy}>
          <h2 id="catalogue-title">Vos prix, dès le premier devis.</h2>
          <p>En clé en main, on importe vos tarifs depuis vos fichiers.</p>
        </div>
      </section>
      <section className={`${s.card} ${s.directory}`} aria-labelledby="metiers-title">
        <h2 id="metiers-title">Choisissez votre métier.</h2>
        <ul>
          {metiers.map(({ slug, metier, quote }) => (
            <li key={slug}>
              <Link to={`/${slug}`}>
                <span>{metier.split(" / ")[0].replace(/ bois$/, "")}<small>{quote.title}</small></span>
                <ChevronRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
