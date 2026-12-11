/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["JetBrains Mono", "ui-monospace", "monospace"],
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
      },
      // Fallbacks only: the live theme values come from CSS variables in index.css.
      colors: {
        ink: "#0F172A",
        muted: "#475569",
        paper: "#F8FAFC",
        surface: "#FFFFFF",
        accent: "#15803D",
        line: "#E2E8F0",
      },
    },
  },
  plugins: [],
};
