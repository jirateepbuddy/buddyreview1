import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#FF0089",
          purple: "#2D137D",
          midnight: "#01082F",
          violet: "#5F26E5"
        }
      },
      fontFamily: {
        sans: ["Kanit", "Inter", "Noto Sans Thai", "Arial", "sans-serif"],
        display: ["Pierson", "Kanit", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 0 48px rgba(255, 0, 137, 0.32)"
      }
    }
  }
};

export default config;
