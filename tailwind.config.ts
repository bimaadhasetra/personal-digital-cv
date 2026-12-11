import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#060b18",   // Deep navy black
          soft: "#0d1526",      // Dark navy
          line: "#1a2d4d",      // Navy border
        },
        paper: "#e8f0ff",       // Cool white-blue tint
        muted: "#7a9abf",       // Muted blue-grey
        accent: {
          DEFAULT: "#3B82F6",   // Biru primary
          soft: "#60A5FA",      // Biru soft/light
        },
        // Light mode overrides (via CSS variables or separate tokens)
        light: {
          bg: "#f0f6ff",
          surface: "#ffffff",
          border: "#c5d8f0",
          text: "#0d1a2e",
          muted: "#4a6080",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
