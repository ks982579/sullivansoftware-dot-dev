import { describe, expect, it } from "vitest";
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  buildThemeInitScript,
  getOtherTheme,
  parseThemeName,
} from "./themeName";

function runInitScript(getItem: (key: string) => string | null): string {
  const documentElement = { dataset: { theme: DEFAULT_THEME as string } };
  new Function("localStorage", "document", buildThemeInitScript())({ getItem }, { documentElement });
  return documentElement.dataset.theme;
}

describe("parseThemeName", () => {
  it("accepts known themes", () => {
    expect(parseThemeName("japanese-retro")).toBe("japanese-retro");
    expect(parseThemeName("retro-neon")).toBe("retro-neon");
  });

  it.each([null, undefined, "", "dark"])("falls back to the default for %s", (value) => {
    expect(parseThemeName(value)).toBe(DEFAULT_THEME);
  });
});

describe("getOtherTheme", () => {
  it("swaps between the two themes", () => {
    expect(getOtherTheme("retro-neon")).toBe("japanese-retro");
    expect(getOtherTheme("japanese-retro")).toBe("retro-neon");
  });
});

describe("buildThemeInitScript", () => {
  it("applies the saved theme", () => {
    const saved: Record<string, string> = { [THEME_STORAGE_KEY]: "japanese-retro" };
    expect(runInitScript((key) => saved[key] ?? null)).toBe("japanese-retro");
  });

  it("keeps the default when the saved value is unknown", () => {
    expect(runInitScript(() => "nope")).toBe(DEFAULT_THEME);
  });

  it("keeps the default when storage is blocked", () => {
    expect(runInitScript(() => { throw new Error("blocked"); })).toBe(DEFAULT_THEME);
  });
});
