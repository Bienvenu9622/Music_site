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
        primary: {
          DEFAULT: "#E88737", // Orange vif (Jabuka brand color)
          dark: "#C9732A",
          light: "#F5A55C",
        },
        secondary: {
          DEFAULT: "#000000", // Noir (barre du logo)
          dark: "#000000",
          light: "#333333",
        },
        accent: {
          DEFAULT: "#FFFFFF", // Blanc (texte et éléments)
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

