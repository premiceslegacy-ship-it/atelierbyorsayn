import g from "./Glass.module.css";

/** Notification en verre liquide : lentille `data-liquid` sous le contenu, reflets calculés par `applyLiquidGlass`. */
export function Glass({ className, icon, round, title, text, time, decorative, dark }: {
  className?: string;
  icon: string;
  round?: boolean;
  title: string;
  text: React.ReactNode;
  time?: string;
  decorative?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`${g.glass} ${dark ? g.dark : ""} ${className ?? ""}`} aria-hidden={decorative ? "true" : undefined}>
      <i className={g.lens} data-liquid="" data-vl-flou="6" data-vl-teinte={dark ? "rgba(46,46,52,.5)" : "rgba(255,255,255,.4)"} aria-hidden="true" />
      <img className={round ? g.round : undefined} src={icon} alt="" width="40" height="40" />
      <span><b>{title}</b><small>{text}</small></span>
      {time && <time>{time}</time>}
    </div>
  );
}
