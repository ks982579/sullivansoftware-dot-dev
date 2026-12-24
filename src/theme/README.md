# Themes

The site has two themes. `data-theme` on `<html>` selects one, and the nav bar button switches it.

| Theme | `data-theme` | Role |
|---|---|---|
| Retro Neon | `retro-neon` | Dark, the default |
| Japanese Retro | `japanese-retro` | Light |

## Files

- `src/app/globals.css`: colour values per theme, plus Retro Neon fonts, title glow and scanlines
- `tailwind.config.ts`: maps token classes to those variables
- `themeName.ts`: theme names, storage key (`theme`) and the script that applies the saved theme before first paint
- `useThemeName.ts`: `useThemeName()` and `setThemeName()`
- `theme.ts`: MUI palettes, which repeat the values in `globals.css`

## Rule: never hardcode a colour

Use token classes, never `text-white`, `bg-gray-100` or hex values. All tokens accept opacity, such as `bg-primary/20`.

| Need | Class |
|---|---|
| Page and card surfaces | `bg-background`, `bg-paper` |
| Body and muted text | `text-text-primary`, `text-text-secondary` |
| Brand colours | `primary`, `secondary`, `accent-orange`, `accent-blue`, `accent-green` |
| Text on a solid brand fill | `text-on-primary`, `text-on-secondary`, `text-on-accent` |
| Status | `danger`, `success`, `warning`, with `text-on-status` on a solid fill |
| Tinted status panel | `bg-danger/10 border-danger/40 text-danger` |
| Neutral button | `bg-text-primary/10 text-text-primary hover:bg-text-primary/20` |
| Code background | `bg-code` |
| Text-to-speech controls | `speak`, and `speak-outline` for the active glow |
| Page grid background | `page-grid` |
| Glowing main page title | `neon-title` on the `h1`; not for blog, note or quiz titles |
