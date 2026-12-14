/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        canvas: "#F5F5F2",
        surface: {
          DEFAULT: "#FFFFFF",
          warm: "#FAF9F5",
          subtle: "#EFEFEA",
        },
        ink: {
          DEFAULT: "#292929",
          muted: "#858585",
        },
        line: "#E4E4DF",
        accent: {
          DEFAULT: "#FDD835",
          hover: "#F4CA16",
          soft: "#FFF6C4",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(41, 41, 41, 0.04), 0 10px 30px -12px rgba(41, 41, 41, 0.08)",
        "card-hover": "0 8px 24px -6px rgba(41, 41, 41, 0.12), 0 0 0 1px rgba(253, 216, 53, 0.65)",
        glow: "0 12px 32px -8px rgba(253, 216, 53, 0.55)",
      },
    },
  },
  plugins: [],
};
