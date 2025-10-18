import type { Config } from 'tailwindcss';

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--nm-bg)",
        surface: "var(--nm-surface)",
        text: "var(--nm-text)",
        textMuted: "var(--nm-text-muted)",
        primary: "var(--nm-primary)",
        primary700: "var(--nm-primary-700)",
        primary900: "var(--nm-primary-900)"
      },
      borderRadius: {
        nm: "var(--nm-radius)"
      }
    }
  },
  plugins: []
} satisfies Config;
