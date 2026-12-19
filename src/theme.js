// Keep the key and the fallback order in sync with the inline script in
// index.html, which sets the theme before the first paint.
const THEME_STORAGE_KEY = "portfolio-theme";
const systemLightQuery = window.matchMedia("(prefers-color-scheme: light)");

export function getPreferredTheme() {
  const systemTheme = systemLightQuery.matches ? "light" : "dark";

  return readSavedTheme() ?? systemTheme;
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn("Theme could not be saved:", error);
  }
}

/** Runs the listener when the device theme or another tab changes the theme. */
export function subscribeToThemeChanges(listener) {
  systemLightQuery.addEventListener("change", listener);
  window.addEventListener("storage", listener);

  return () => {
    systemLightQuery.removeEventListener("change", listener);
    window.removeEventListener("storage", listener);
  };
}

function readSavedTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const isValidTheme = savedTheme === "light" || savedTheme === "dark";

    return isValidTheme ? savedTheme : null;
  } catch (error) {
    console.warn("Saved theme could not be read:", error);
    return null;
  }
}
