/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
        display: ["'Playfair Display'", "serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        brand: {
          50:  "#eeecff",
          100: "#d5d0ff",
          200: "#b3acff",
          300: "#8f87ff",
          400: "#6c63ff",
          500: "#5850e8",
          600: "#4540cc",
          700: "#3330a0",
          800: "#232070",
          900: "#141240",
        },
        surface: {
          50:  "#f0f0ff",
          100: "#e0e0f5",
          800: "#1a1a24",
          850: "#14141e",
          900: "#0f0f17",
          950: "#0a0a0f",
        },
      },
      borderColor: {
        DEFAULT: "rgba(255,255,255,0.07)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.35s ease forwards",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideUp: {
          "0%":   { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: 1 },
          "50%":      { opacity: 0.3 },
        },
      },
    },
  },
  plugins: [],
};