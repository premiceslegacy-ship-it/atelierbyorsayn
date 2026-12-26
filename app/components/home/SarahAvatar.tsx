import s from "./SarahAvatar.module.css";

/** Sarah comme dans l'app : son portrait, l'anneau et le halo qui tournent quand elle travaille. */
export function SarahAvatar({ state = "idle", size = 64 }: { state?: "idle" | "listening" | "thinking"; size?: number }) {
  return (
    <span className={s.orb} data-state={state} style={{ width: size, height: size }} aria-hidden="true">
      <img src="/sarah-avatar-144.webp" alt="" width="144" height="144" loading="lazy" />
    </span>
  );
}
