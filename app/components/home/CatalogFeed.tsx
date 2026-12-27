import { Inbox } from "lucide-react";
import s from "./CatalogFeed.module.css";

/** Le coude occupe le seul intervalle entre le catalogue et la carte de Sarah. */
export function CatalogFeed() {
  return (
    <div className={s.feed} aria-hidden="true">
      <span><Inbox />Vos prix du catalogue</span>
      <svg width="144" height="54" viewBox="0 0 144 54" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="106" cy="3" r="3" fill="currentColor" stroke="none" />
        <path d="M106 4 V15 Q106 27 94 27 H50 Q38 27 38 39 V52" strokeDasharray="3 5" strokeWidth="1.5" />
        <path d="M33 47 38 52 43 47" strokeWidth="2" />
      </svg>
    </div>
  );
}
