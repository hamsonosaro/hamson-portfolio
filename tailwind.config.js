/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        canvas: "#0b0d12",
        surface: {
          DEFAULT: "#12151c",
          raised: "#191d26",
          subtle: "#1c2029",
        },
        line: "#252a35",
        accent: {
          DEFAULT: "#2b6ff0",
          soft: "#86b0fa",
        },
      },
    },
  },
  plugins: [],
};
