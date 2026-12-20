import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--pillu-bg)",
        "bg-soft": "var(--pillu-bg-soft)",
        surface: "var(--pillu-surface)",
        "surface-muted": "var(--pillu-surface-muted)",
        ink: "var(--pillu-ink)",
        "ink-muted": "var(--pillu-ink-muted)",
        accent: "var(--pillu-accent)",
        "accent-strong": "var(--pillu-accent-strong)",
        "accent-soft": "var(--pillu-accent-soft)",
        secondary: "var(--pillu-secondary)",
        line: "var(--pillu-line)",
      },
      fontFamily: {
        sans: ["var(--pillu-font-body)", "ui-rounded", "system-ui", "sans-serif"],
        display: ["var(--pillu-font-display)", "var(--pillu-font-body)", "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px var(--pillu-shadow)",
        card: "0 16px 40px -20px var(--pillu-shadow)",
        glow: "0 0 28px -6px var(--pillu-accent)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 4s ease-in-out infinite",
        twinkle: "twinkle 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
