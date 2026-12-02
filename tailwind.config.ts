import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "var(--ink, #0E0B09)",
          soft: "var(--ink-soft, #1A1411)",
        },
        cream: {
          DEFAULT: "var(--cream, #E9E0D2)",
          dark: "var(--cream-dark, #DDD2C0)",
          light: "#F5EFE6",
        },
        gold: {
          DEFAULT: "var(--gold, #C9965B)",
          light: "#DFC094",
          dark: "#A6753E",
        },
        text: {
          light: "var(--text-light, #F3EBDD)",
          "muted-dark": "var(--text-muted-dark, #8C8272)",
          "muted-light": "var(--text-muted-light, #6F6657)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "'Cormorant Garamond'", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "'Jost'", "Inter", "sans-serif"],
        display: ["var(--font-display)", "'Syne'", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.2em",
        tracked: "0.15em",
        luxury: "0.25em",
      },
      maxWidth: {
        luxury: "1440px",
      },
    },
  },
  plugins: [],
};
export default config;
