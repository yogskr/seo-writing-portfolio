import { useTheme } from "../../hooks/useTheme";
import { Icon } from "../icon/Icon";

export function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      onClick={toggleTheme}
      className="relative grid h-11 w-20 shrink-0 grid-cols-2 place-items-center rounded-full border border-line bg-tile-raised p-1 text-soft hover:border-accent"
    >
      <span
        className={`absolute top-1 left-1 size-8.5 rounded-full bg-frost ease-out motion-safe:transition-transform motion-safe:duration-200 ${isDark ? "translate-x-9" : ""}`}
      />
      <Icon
        name="sun"
        className={`relative size-4.5 ${isDark ? "" : "text-ink"}`}
      />
      <Icon
        name="moon"
        className={`relative size-4.5 ${isDark ? "text-ink" : ""}`}
      />
    </button>
  );
}
