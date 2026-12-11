/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./404.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', "serif"],
        ubuntu: ["Ubuntu", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#1C6C8C",
          dark: "#0E3F54",
          deep: "#0A2E3D",
          light: "#E8F2F6",
        },
        secondary: {
          DEFAULT: "#FF6B35",
          // Versão mais escura para texto pequeno (contraste AA sobre branco)
          dark: "#C94A1A",
          light: "#FFF0EA",
        },
        ink: "#0F2430",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out both",
        "fade-in-delay": "fadeIn 0.8s ease-out 0.2s both",
        "fade-in-delay-2": "fadeIn 0.8s ease-out 0.4s both",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
