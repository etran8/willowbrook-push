import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
    },
    extend: {
      colors: {
        brand: {
          50: "#eff9f7",
          100: "#d7f0ea",
          200: "#b0e0d5",
          300: "#7fc9ba",
          400: "#4fac9c",
          500: "#2f8f7f",
          600: "#227267",
          700: "#1e5c54",
          800: "#1c4a45",
          900: "#193e3a",
          950: "#0a2321",
        },
        sand: {
          50: "#fbf9f5",
          100: "#f6f1e8",
          200: "#ece1cc",
          300: "#ddc9a3",
          400: "#ccab74",
          500: "#bd9152",
          600: "#a77a44",
          700: "#8a6139",
          800: "#714f33",
          900: "#5d422c",
        },
        coral: {
          50: "#fff3f1",
          100: "#ffe3de",
          200: "#ffccc2",
          300: "#ffa793",
          400: "#fb7a5c",
          500: "#f15535",
          600: "#dd3c1c",
          700: "#b92f16",
          800: "#992a17",
          900: "#7f2818",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 2px 10px 0 rgb(25 62 58 / 0.08)",
        card: "0 4px 24px -4px rgb(25 62 58 / 0.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};

export default config;
