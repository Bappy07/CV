import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f2f5f9",
          100: "#e3e9f2",
          200: "#c7d4e6",
          300: "#9fb4d3",
          400: "#6f8fbb",
          500: "#4d70a3",
          600: "#3a5888",
          700: "#2f476e",
          800: "#283c5c",
          900: "#1f2f47",
          950: "#162033",
        },
        accent: {
          DEFAULT: "#3b6ea5",
          light: "#e8f0f8",
          muted: "#5a85b3",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "Segoe UI", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 2px 16px rgba(31, 47, 71, 0.06)",
        card: "0 4px 24px rgba(31, 47, 71, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
