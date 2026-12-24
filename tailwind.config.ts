import type { Config } from "tailwindcss";

// Values live per theme in src/app/globals.css
const themeColor = (name: string): string => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: themeColor("primary"),
          light: themeColor("primary-light"),
          dark: themeColor("primary-dark"),
        },
        secondary: {
          DEFAULT: themeColor("secondary"),
          light: themeColor("secondary-light"),
          dark: themeColor("secondary-dark"),
        },
        accent: {
          DEFAULT: themeColor("accent-orange"),
          orange: themeColor("accent-orange"),
          blue: themeColor("accent-blue"),
          green: themeColor("accent-green"),
        },
        background: {
          DEFAULT: themeColor("background"),
          paper: themeColor("paper"),
        },
        paper: themeColor("paper"),
        text: {
          primary: themeColor("text"),
          secondary: themeColor("text-muted"),
        },
        on: {
          primary: themeColor("on-primary"),
          secondary: themeColor("on-secondary"),
          accent: themeColor("on-accent"),
          status: themeColor("on-status"),
          footer: themeColor("on-footer"),
        },
        footer: themeColor("footer"),
        danger: themeColor("danger"),
        success: themeColor("success"),
        warning: themeColor("warning"),
        code: themeColor("code"),
        speak: themeColor("speak"),
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        head: ["var(--font-head)"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
} satisfies Config;
