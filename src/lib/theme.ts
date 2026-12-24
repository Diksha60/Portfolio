export type ThemePreference = "light" | "dark" | "system";

declare global {
  interface Window {
    /** Defined by ThemeScript before first paint. */
    __applyTheme?: (preference: ThemePreference) => void;
  }
}

/** Calls back whenever the theme or the preference behind it changes. */
export function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
  return () => observer.disconnect();
}

export const isDarkTheme = () => document.documentElement.classList.contains("dark");

export const themePreference = () =>
  (document.documentElement.dataset.theme ?? "system") as ThemePreference;

/** Saves the preference and cross-fades the page to it where the browser can. */
export function setTheme(preference: ThemePreference) {
  try {
    if (preference === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", preference);
  } catch {
    /* storage unavailable: the theme still applies for this visit */
  }
  const apply = () => window.__applyTheme?.(preference);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !document.startViewTransition) apply();
  else document.startViewTransition(apply);
}
