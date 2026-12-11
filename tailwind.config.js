/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Figtree", "sans-serif"],
      },
      colors: {
        ink: "#0F172A",
        muted: "#64748B",
        paper: "#F1F5F9",
        surface: "#FFFFFF",
        accent: "#0369A1",
        line: "#D0D8E4",
      },
    },
  },
  plugins: [],
};
