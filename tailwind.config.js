/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nexel: {
          bg: "#05070B",
          surface: "#0A0E17",
          primary: "#06b6d4",
          secondary: "#14b8a6",
          accent: "#22d3ee",
        },
        // Verzia 3 (/v3): farby podľa značky (Systems / Home) cez CSS premenné
        t3: {
          "bg": "rgb(var(--t3-bg) / <alpha-value>)",
          "paper": "rgb(var(--t3-paper) / <alpha-value>)",
          "ink": "rgb(var(--t3-ink) / <alpha-value>)",
          "muted": "rgb(var(--t3-muted) / <alpha-value>)",
          "line": "rgb(var(--t3-line) / <alpha-value>)",
          "accent": "rgb(var(--t3-accent) / <alpha-value>)",
          "accent-deep": "rgb(var(--t3-accent-deep) / <alpha-value>)",
          "accent-soft": "rgb(var(--t3-accent-soft) / <alpha-value>)",
          "night": "rgb(var(--t3-night) / <alpha-value>)",
          "night-2": "rgb(var(--t3-night-2) / <alpha-value>)",
          "night-3": "rgb(var(--t3-night-3) / <alpha-value>)",
          "night-line": "rgb(var(--t3-night-line) / <alpha-value>)",
          "night-muted": "rgb(var(--t3-night-muted) / <alpha-value>)",
          "hero": "rgb(var(--t3-hero) / <alpha-value>)",
          "bar": "rgb(var(--t3-bar) / <alpha-value>)",
          "ph": "rgb(var(--t3-ph) / <alpha-value>)",
        },
        // Verzia 2 (/v2): svetlý moderný web
        v2: {
          bg: "#F2F3F1",
          paper: "#FFFFFF",
          ink: "#0D1014",
          muted: "#4A515A",
          line: "#D6DAD5",
          blue: "#1660F5",
          "blue-deep": "#0E47C2",
          night: "#0D1014",
          "night-2": "#171B20",
          "night-line": "#2A3037",
          "night-muted": "#A3ABB4",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        arch: ['"Archivo Variable"', "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 12s linear infinite",
        "beam-slow": "beam 7s linear infinite",
        "beam-medium": "beam 4s linear infinite",
        "beam-fast": "beam 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-15px)" },
        },
        beam: {
          "0%": { left: "-10%", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { left: "110%", opacity: "0" },
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
