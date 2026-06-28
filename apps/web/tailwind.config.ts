import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        paper: "rgb(var(--color-paper) / <alpha-value>)",
        moss: "rgb(var(--color-moss) / <alpha-value>)",
        clay: "rgb(var(--color-clay) / <alpha-value>)",
        gold: "rgb(var(--color-gold) / <alpha-value>)"
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        body: ["Avenir Next", "Trebuchet MS", "Verdana", "sans-serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgb(31 43 36 / 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
