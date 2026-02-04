import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#670013",
          50: "#f5e5e8",
          100: "#e8ccd1",
          200: "#d9a5ae",
          300: "#c87a87",
          400: "#b85566",
          500: "#670013",
          600: "#5a0011",
          700: "#4d000f",
          800: "#40000d",
          900: "#33000b",
        },
        secondary: {
          DEFAULT: "#f1e2d3",
          50: "#fefaf7",
          100: "#fdf5ef",
          200: "#faf0e3",
          300: "#f1e2d3",
          400: "#e8d4c3",
          500: "#dfc6b3",
          600: "#d6b8a3",
        },
        neutral: {
          white: "#ffffff",
          black: "#000000",
          gray: {
            50: "#fafafa",
            100: "#f5f5f5",
            200: "#e5e5e5",
            300: "#d4d4d4",
            400: "#a3a3a3",
            500: "#737373",
            600: "#525252",
            700: "#404040",
            800: "#262626",
            900: "#171717",
          },
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
