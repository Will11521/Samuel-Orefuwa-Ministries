import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "serif"],
      },
      colors: {
        brand: {
          accent: "#fbbf24",
          foreground: "#fafafa",
          muted: "#a3a3a3",
        },
      },
      boxShadow: {
        glow: "0 8px 30px rgba(251,191,36,0.25)",
      },
      gridTemplateColumns: {
        pillars: "repeat(auto-fit, minmax(220px, 1fr))",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(251,191,36,0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(251,191,36,0)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
      },
    },
  },
};

export default config;
