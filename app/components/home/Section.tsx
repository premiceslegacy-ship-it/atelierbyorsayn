import type { ReactNode } from "react";
import s from "./Section.module.css";

/**
 * Une grille pour toute la page. L'énoncé tient dans un seul titre à deux valeurs : la promesse à l'encre,
 * sa suite en gris, au même corps. Puis l'objet en pleine largeur.
 */
export function Section({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  const titleId = `${id}-title`;
  return (
    <section id={id} className={s.section} aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </section>
  );
}
