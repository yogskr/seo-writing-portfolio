import { DEFAULT_THEME, THEME_STORAGE_KEY } from "../lib/theme";

// The first theme is set by the inline script in BaseLayout.astro, before the
// first paint. This file keeps the switch and the page in step after that.
const themeSwitch = document.getElementById("theme-switch");

syncTheme();
themeSwitch.addEventListener("click", toggleTheme);
// Another tab changed the theme
window.addEventListener("storage", syncTheme);
// The page came back from the back/forward cache with an older theme
window.addEventListener("pageshow", syncTheme);

function toggleTheme() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  saveTheme(nextTheme);
  showTheme(nextTheme);
}

function syncTheme() {
  const currentTheme = document.documentElement.dataset.theme;

  showTheme(readSavedTheme() ?? currentTheme ?? DEFAULT_THEME);
}

function showTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeSwitch.setAttribute("aria-checked", String(theme === "dark"));
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn("Theme could not be saved:", error);
  }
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
