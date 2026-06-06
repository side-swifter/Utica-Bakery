import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F6EFE3",
          50: "#FFFDF8",
          100: "#FBF6EB",
          200: "#F6EFE3",
          300: "#EFE5D2",
          400: "#E5D7BD",
        },
        sugar: "#FFFDF8",
        espresso: {
          DEFAULT: "#3A2A1E",
          50: "#8E7967",
          100: "#7C6754",
          200: "#604B3B",
          300: "#4A3528",
          400: "#3A2A1E",
          500: "#2A1E14",
        },
        cherry: {
          DEFAULT: "#8E2C3B",
          50: "#C8758A",
          100: "#B05064",
          200: "#9B3A4F",
          300: "#8E2C3B",
          400: "#73222F",
          500: "#591923",
        },
        pistachio: {
          DEFAULT: "#7C9A6B",
          50: "#A6BD96",
          100: "#94B084",
          200: "#7C9A6B",
          300: "#637E54",
        },
        gold: {
          DEFAULT: "#C9904A",
          50: "#E0B988",
          100: "#D6A668",
          200: "#C9904A",
          300: "#A8783A",
        },
        flour: "#D8CEC2",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-xl": ["clamp(3rem, 8.5vw, 8rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "hero-lg": ["clamp(2.5rem, 6.5vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
        "display-xl": ["clamp(2.5rem, 6vw, 5.5rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(2rem, 4.5vw, 4rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
      },
      letterSpacing: {
        "label": "0.18em",
      },
      backgroundImage: {
        "paper-grain": "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.227 0 0 0 0 0.165 0 0 0 0 0.118 0 0 0 0.18 0'/></filter><rect width='200' height='200' filter='url(%23n)' opacity='0.6'/></svg>\")",
      },
      animation: {
        "marquee": "marquee 40s linear infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0%)" },
          to: { transform: "translateX(-50%)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
