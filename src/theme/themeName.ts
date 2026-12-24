export const THEME_NAMES = ["retro-neon", "japanese-retro"] as const;
export type ThemeName = (typeof THEME_NAMES)[number];

export const DEFAULT_THEME: ThemeName = "retro-neon";
export const THEME_STORAGE_KEY = "theme";

export const THEME_LABELS: Record<ThemeName, string> = {
  "retro-neon": "Retro Neon",
  "japanese-retro": "Japanese Retro",
};

export function parseThemeName(value: string | null | undefined): ThemeName {
  return THEME_NAMES.find((name) => name === value) ?? DEFAULT_THEME;
}

export function getOtherTheme(current: ThemeName): ThemeName {
  return current === "retro-neon" ? "japanese-retro" : "retro-neon";
}

/** Inline script that applies the saved theme before first paint, so the page never flashes. */
export function buildThemeInitScript(): string {
  const names = JSON.stringify(THEME_NAMES);
  const key = JSON.stringify(THEME_STORAGE_KEY);
  return `try{var t=localStorage.getItem(${key});if(${names}.indexOf(t)>=0)document.documentElement.dataset.theme=t}catch(e){}`;
}
