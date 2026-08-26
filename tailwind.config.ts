import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2f8",
          100: "#d7e0ee",
          200: "#aebfdd",
          300: "#8099c9",
          400: "#4f6fac",
          500: "#325091",
          600: "#213b73",
          700: "#182c58",
          800: "#0f1d3d",
          900: "#0a1428",
          950: "#060c19",
        },
        aqua: {
          50: "#eefcfd",
          100: "#d4f6f9",
          200: "#a9edf3",
          300: "#72dee8",
          400: "#39c6d6",
          500: "#1aa9bb",
          600: "#15879a",
          700: "#166d7d",
          800: "#185867",
          900: "#184a57",
          950: "#092e39",
        },
        leaf: {
          50: "#f1faf1",
          100: "#dcf2dd",
          200: "#bbe5be",
          300: "#8fd196",
          400: "#5fb56a",
          500: "#3d984a",
          600: "#2c7a39",
          700: "#256130",
          800: "#214e2a",
          900: "#1c4124",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "water-gradient":
          "linear-gradient(135deg, #eefcfd 0%, #d4f6f9 35%, #a9edf3 70%, #72dee8 100%)",
        "hero-gradient":
          "radial-gradient(120% 120% at 100% 0%, #d4f6f9 0%, #ffffff 55%)",
      },
      keyframes: {
        "flow-x": {
          "0%": { backgroundPositionX: "0%" },
          "100%": { backgroundPositionX: "200%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        ripple: {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
      },
      animation: {
        "flow-x": "flow-x 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        ripple: "ripple 2.5s ease-out infinite",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(15, 29, 61, 0.18)",
        card: "0 4px 24px -6px rgba(15, 29, 61, 0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
