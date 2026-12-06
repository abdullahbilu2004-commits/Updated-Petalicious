/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./data/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#F7E9E8",
        rose: "#A64D65",
        wine: "#6B3548",
        ivory: "#FFF9F5",
        charcoal: "#292326",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: { soft: "0 10px 30px -12px rgba(107,53,72,0.25)" },
      keyframes: {
        pop: { "0%": { transform: "scale(.6)", opacity: "0" }, "100%": { transform: "scale(1)", opacity: "1" } },
        slideUp: { "0%": { transform: "translateY(12px)", opacity: "0" }, "100%": { transform: "translateY(0)", opacity: "1" } },
      },
      animation: { pop: "pop .5s ease-out both", slideUp: "slideUp .3s ease-out both" },
    },
  },
  plugins: [],
};
