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
        {metiers.map((metier, index) => {
          const name = metier.metier.split(" / ")[0].replace(/ bois$/, "");
          return (
            <Fragment key={metier.slug}>
              <span className={s.word}>
                <Link to={`/${metier.slug}`}>{index ? name.toLocaleLowerCase("fr") : name}</Link>
                {index === metiers.length - 2 ? "" : ","}
              </span>
              {index === metiers.length - 2 ? " ou " : " "}
            </Fragment>
          );
        })}
        <span className={s.soft}>Sarah chiffre avec les mots de votre métier.</span>
      </p>
    </section>
  );
}
