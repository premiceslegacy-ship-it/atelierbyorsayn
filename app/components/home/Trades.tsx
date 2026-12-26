import { Fragment } from "react";
import { Link } from "react-router";
import { metiers } from "@legacy/data/metiers";
import s from "./Trades.module.css";

/** Les métiers dans une phrase : on se reconnaît, on ouvre sa page. */
export function Trades() {
  return (
    <section className={s.trades} aria-labelledby="metiers-title">
      <h2 id="metiers-title" className="sr-only" data-lire>Votre métier</h2>
      <p>
        Choisissez votre métier :{" "}
        {metiers.map((metier, index) => {
          const name = metier.metier.split(" / ")[0].replace(/ bois$/, "").toLocaleLowerCase("fr");
          const last = index === metiers.length - 1;
          const beforeLast = index === metiers.length - 2;
          return (
            <Fragment key={metier.slug}>
              <span className={s.word}>
                <Link to={`/${metier.slug}`}>{name}</Link>
                {last ? "." : beforeLast ? "" : ","}
              </span>
              {last ? "" : beforeLast ? " ou " : " "}
            </Fragment>
          );
        })}
      </p>
    </section>
  );
}
