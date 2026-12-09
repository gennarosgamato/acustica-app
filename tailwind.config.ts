import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        feltro: {
          50: "#faf8f4",
          100: "#f3efe7",
          200: "#e7dfd2",
          300: "#d8cbb6",
          400: "#c2b096",
          500: "#a89477",
          600: "#7a6c55", // ≥4.5:1 su bianco e feltro-50 (WCAG AA per testo normale)
          700: "#6f624d",
          800: "#57503f",
          900: "#3e3a30",
        },
        salvia: {
          50: "#f2f5ef",
          100: "#e3e9dc",
          200: "#c6d4ba",
          300: "#a3b892",
          400: "#7d9a6c",
          500: "#5f7f50",
          600: "#4a653e",
          700: "#3b5132",
          800: "#2f4029",
          900: "#263322",
        },
        terra: "#8a5a3b",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
