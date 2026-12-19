import { useEffect, useState } from "react";

import {
  getPreferredTheme,
  saveTheme,
  subscribeToThemeChanges,
} from "../theme";

export function useTheme() {
  const [theme, setTheme] = useState(getPreferredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(
    () => subscribeToThemeChanges(() => setTheme(getPreferredTheme())),
    [],
  );

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    saveTheme(nextTheme);
    setTheme(nextTheme);
  }

  return { theme, toggleTheme };
}
