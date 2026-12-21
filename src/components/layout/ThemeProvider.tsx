"use client";

import { useEffect, useLayoutEffect } from "react";
import { useUiStore, type ThemeMode } from "@/store/useUiStore";

const STORAGE_KEY = "Halal-theme";
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function isValidThemeMode(value: string | null): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

function applyTheme(mode: ThemeMode) {
  try {
    const root = document.documentElement;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = mode === "dark" || (mode === "system" && prefersDark);
    root.classList.toggle("dark", isDark);
  } catch {
    // ignore matchMedia / DOM errors
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useUiStore((s) => s.theme);
  const setTheme = useUiStore((s) => s.setTheme);

  // Hydrate saved theme from localStorage before first paint
  useIsomorphicLayoutEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initial: ThemeMode = isValidThemeMode(saved) ? saved : "system";
      setTheme(initial);
      applyTheme(initial);
    } catch {
      applyTheme("system");
    }
  }, [setTheme]);

  // Persist changes and listen for system theme updates
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage quota / privacy mode errors
    }

    applyTheme(theme);

    if (theme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isValidThemeMode(event.newValue)) {
        setTheme(event.newValue);
        applyTheme(event.newValue);
      }
    };

    media.addEventListener("change", onChange);
    window.addEventListener("storage", onStorage);

    return () => {
      media.removeEventListener("change", onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [theme, setTheme]);

  return <>{children}</>;
}