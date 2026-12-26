import { HOME_NOTES } from "../../data/home";
import s from "./Notes.module.css";

/** Les sources datées des chiffres de la page, sur l'accueil et les pages métier. */
export function Notes() {
  return (
    <aside className={s.notes} aria-label="Sources" data-utile="fait">
      <ol>{HOME_NOTES.map((note, index) => <li key={note} id={`note-${index + 1}`}>{note}</li>)}</ol>
    </aside>
  );
}
