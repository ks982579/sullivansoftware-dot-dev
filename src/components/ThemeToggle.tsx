"use client";

import { THEME_LABELS, getOtherTheme } from "@/theme/themeName";
import { setThemeName, useThemeName } from "@/theme/useThemeName";

export default function ThemeToggle(): React.JSX.Element {
  const themeName = useThemeName();
  const otherTheme = getOtherTheme(themeName);

  return (
    <button
      type="button"
      onClick={() => setThemeName(otherTheme)}
      aria-label={`Switch to ${THEME_LABELS[otherTheme]} theme`}
      title={`Switch to ${THEME_LABELS[otherTheme]} theme`}
      className="shrink-0 whitespace-nowrap px-3 py-1.5 text-sm font-semibold rounded border border-primary text-primary hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors"
    >
      {themeName === "retro-neon" ? "☀ Retro" : "☾ Neon"}
    </button>
  );
}
