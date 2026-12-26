import { useId } from "react";
import s from "./FileIcons.module.css";

/** L'icône PDF telle que le Mac la montre (feuille au coin replié), à la couleur d'Atelier. */
export function PdfIcon({ large = false }: { large?: boolean }) {
  const id = useId();
  return (
    <svg className={large ? s.large : s.file} viewBox="0 0 96 120" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-page`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#f3f1ee" /></linearGradient>
        <linearGradient id={`${id}-fold`} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#dedad3" /><stop offset="1" stopColor="#fbfaf8" /></linearGradient>
      </defs>
      <path d="M8 4h54l30 30v78a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8z" transform="translate(2 -2)" fill={`url(#${id}-page)`} stroke="rgba(40,30,20,.14)" />
      <path d="M64 2v22a8 8 0 0 0 8 8h22z" fill={`url(#${id}-fold)`} stroke="rgba(40,30,20,.14)" />
      <path d="M22 46h42M22 56h52M22 66h34" stroke="#d9d4cc" strokeWidth="4" strokeLinecap="round" />
      <rect x="16" y="80" width="60" height="24" rx="6" fill="#ff9f1c" />
      <text x="46" y="97.5" textAnchor="middle" fontSize="16" fontWeight="750" letterSpacing=".04em" fill="#fff" fontFamily="Geist, system-ui, sans-serif">PDF</text>
    </svg>
  );
}

/** Le dossier du Mac, à la couleur d'Atelier. */
export function FolderIcon() {
  const id = useId();
  return (
    <svg className={s.folder} viewBox="0 0 128 104" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc56b" /><stop offset="1" stopColor="#f39a1e" /></linearGradient>
      </defs>
      <path d="M6 14a8 8 0 0 1 8-8h30c5 0 8 2 11 6l3 4h56a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8z" fill="#d9820f" />
      <path d="M4 34a6 6 0 0 1 6-6h108a6 6 0 0 1 6 6l-3 58a8 8 0 0 1-8 7H15a8 8 0 0 1-8-7z" fill={`url(#${id}-front)`} />
      <path d="M11 30h106" stroke="#ffe0ad" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
