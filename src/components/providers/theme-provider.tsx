"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  THEME_BACKGROUND_COLORS,
  THEME_STORAGE_KEY,
  getStoredTheme,
  getSystemTheme,
  isValidTheme,
  readDocumentTheme,
  type Theme,
} from "@/lib/theme";

interface ThemeContextValue {
  theme: Theme;
  isMounted: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const listeners = new Set<() => void>();

function notifyThemeListeners(): void {
  listeners.forEach((listener) => listener());
}

function subscribeTheme(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getThemeClientSnapshot(): Theme {
  return readDocumentTheme();
}

function getThemeServerSnapshot(): Theme {
  return "dark";
}

const emptySubscribe = () => () => {};

function updateMetaThemeColor(theme: Theme): void {
  const color = THEME_BACKGROUND_COLORS[theme];
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
  metas.forEach((meta) => {
    meta.content = color;
  });
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const transitionFrameRef = useRef<number | null>(null);

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeClientSnapshot,
    getThemeServerSnapshot,
  );

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const applyTheme = useCallback((nextTheme: Theme, animate = true) => {
    const root = document.documentElement;
    updateMetaThemeColor(nextTheme);

    if (root.dataset.theme === nextTheme) {
      return;
    }

    if (animate) {
      if (transitionFrameRef.current !== null) {
        window.cancelAnimationFrame(transitionFrameRef.current);
      }
      root.classList.add("theme-transitioning");
    }

    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;

    if (animate) {
      // Let the browser apply the new styles before measuring the palette transitions.
      const frame = window.requestAnimationFrame(() => {
        const transition = root.getAnimations().find(
          (animation) =>
            "transitionProperty" in animation &&
            animation.transitionProperty === "--theme-light",
        );
        const finish = () => {
          if (transitionFrameRef.current === frame) {
            transitionFrameRef.current = null;
            root.classList.remove("theme-transitioning");
          }
        };

        if (transition) {
          void transition.finished.then(finish, finish);
        } else {
          finish();
        }
      });
      transitionFrameRef.current = frame;
    }

    notifyThemeListeners();
  }, []);

  useEffect(() => {
    const initial = getStoredTheme() ?? getSystemTheme();
    applyTheme(initial, false);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");

    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (getStoredTheme() !== null) {
        return;
      }
      applyTheme(event.matches ? "light" : "dark");
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) {
        return;
      }
      const next = isValidTheme(event.newValue) ? event.newValue : getSystemTheme();
      applyTheme(next);
    };

    mediaQuery.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
      if (transitionFrameRef.current !== null) {
        window.cancelAnimationFrame(transitionFrameRef.current);
        transitionFrameRef.current = null;
      }
      document.documentElement.classList.remove("theme-transitioning");
    };
  }, [applyTheme]);

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage write errors in restricted browsing contexts.
      }
      applyTheme(nextTheme);
    },
    [applyTheme],
  );

  const toggleTheme = useCallback(() => {
    const current = readDocumentTheme();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isMounted,
      setTheme,
      toggleTheme,
    }),
    [isMounted, setTheme, theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
