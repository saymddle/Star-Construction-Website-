/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "media",
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--color-background) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        cta: "rgb(var(--color-cta) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        textPrimary: "rgb(var(--color-text) / <alpha-value>)",
        textSecondary: "rgb(var(--color-text-secondary) / <alpha-value>)",
        borderSubtle: "rgb(var(--color-border) / <alpha-value>)",
        success: "rgb(var(--color-success) / <alpha-value>)",
        error: "rgb(var(--color-error) / <alpha-value>)",
      },
      spacing: {
        section: "96px",
        container: "1200px",
      },
      fontSize: {
        h1: ["56px", { lineHeight: "1.1", fontWeight: "700" }],
        h2: ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        body: ["16px", { lineHeight: "1.6" }],
      },
      borderRadius: {
        subtle: "6px",
      },
      fontFamily: {
        heading: ['var(--font-heading)', "sans-serif"],
        body: ['var(--font-body)', "sans-serif"],
      },
      boxShadow: {
        brutal: "8px 8px 0 0 rgba(41, 37, 36, 0.18)",
        lift: "0 18px 40px -20px rgba(41, 37, 36, 0.35)",
        glow: "0 0 0 3px rgba(158, 26, 26, 0.12)",
      },
      letterSpacing: {
        brutal: "-0.04em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
};
