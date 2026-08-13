import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#05060f",
          900: "#05060f",
          800: "#080a17",
          700: "#0b0e1f",
          600: "#11152a",
        },
        surface: {
          DEFAULT: "rgba(255,255,255,0.03)",
          border: "rgba(255,255,255,0.08)",
        },
        ink: {
          DEFAULT: "#e7e9f3",
          muted: "#a2a8c0",
          faint: "#6b7192",
        },
        accent: {
          violet: "#7c5cff",
          blue: "#4f7cff",
          cyan: "#22d3ee",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(124,92,255,0.45)",
        "glow-cyan": "0 0 60px -15px rgba(34,211,238,0.35)",
        card: "0 20px 60px -30px rgba(0,0,0,0.8)",
      },
      backgroundImage: {
        "accent-gradient":
          "linear-gradient(120deg, #7c5cff 0%, #4f7cff 45%, #22d3ee 100%)",
        "radial-faint":
          "radial-gradient(circle at 50% 0%, rgba(124,92,255,0.16), transparent 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
