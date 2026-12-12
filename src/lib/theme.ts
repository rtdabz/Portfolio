export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "portfolio-theme";

export const THEME_BACKGROUND_COLORS: Record<Theme, string> = {
  dark: "#09090B",
  light: "#FAFAFA",
};

/**
 * Synchronous pre-hydration script placed in `<head>` to apply the saved theme or
 * dark default before the first paint and prevent any theme flash.
 */
export function getThemeInitScript(): string {
  return `(function(){
    var stored;
    try { stored = window.localStorage.getItem("${THEME_STORAGE_KEY}"); } catch (error) {}
    var theme = stored === "light" || stored === "dark"
      ? stored
      : "dark";
    var root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  })();`;
}

export function isValidTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

export function getStoredTheme(): Theme | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function readDocumentTheme(): Theme {
  if (typeof document === "undefined") {
    return "dark";
  }

  const attr = document.documentElement.dataset.theme;
  if (isValidTheme(attr)) {
    return attr;
  }

  return getStoredTheme() ?? "dark";
}
