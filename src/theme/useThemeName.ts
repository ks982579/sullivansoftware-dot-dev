"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY, parseThemeName, type ThemeName } from "./themeName";

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readTheme(): ThemeName {
  return parseThemeName(document.documentElement.dataset.theme);
}

export function setThemeName(name: ThemeName): void {
  document.documentElement.dataset.theme = name;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, name);
  } catch {
    // Storage can be blocked; the theme still applies until reload
  }
  listeners.forEach((listener) => listener());
}

export function useThemeName(): ThemeName {
  return useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
}
