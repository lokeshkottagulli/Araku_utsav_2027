/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#153522",
        forestDark: "#0d2418",
        gold: "#d8a13e",
        cream: "#f5f1e7",
        rust: "#c9672b"
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        serif: ["Playfair Display", "serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(18, 43, 27, .12)"
      }
    }
  },
  plugins: []
};
