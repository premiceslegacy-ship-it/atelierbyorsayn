import type { ReactNode } from "react";
import s from "./Section.module.css";

/** La grille de la page : le nom à gauche, l'énoncé à partir de la moitié, puis l'objet en pleine largeur. */
export function Section({ id, name, title, children }: { id?: string; name: string; title: ReactNode; children: ReactNode }) {
  const titleId = `${id ?? name.toLowerCase()}-title`;
  return (
    <section id={id} className={s.section} aria-labelledby={titleId}>
      <header className={s.head}>
        <p>{name}</p>
        <h2 id={titleId}>{title}</h2>
      </header>
      {children}
    </section>
  );
}
