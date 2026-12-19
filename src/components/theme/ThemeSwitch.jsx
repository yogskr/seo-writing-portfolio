import { Icon } from "../icon/Icon";

/** Works through src/scripts/theme-switch.js, which finds it by its id. */
export function ThemeSwitch() {
  return (
    <button
      id="theme-switch"
      type="button"
      role="switch"
      aria-checked="false"
      aria-label="Dark mode"
      className="relative grid h-11 w-20 shrink-0 grid-cols-2 place-items-center rounded-full border border-line bg-tile-raised p-1 text-soft hover:border-accent"
    >
      <span className="absolute top-1 left-1 size-8.5 rounded-full bg-frost ease-out motion-safe:transition-transform motion-safe:duration-200 dark:translate-x-9" />
      <Icon name="sun" className="relative size-4.5 text-ink dark:text-soft" />
      <Icon name="moon" className="relative size-4.5 dark:text-ink" />
    </button>
  );
}
