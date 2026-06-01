/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', "sans-serif"],
        body: ['"DM Sans"', "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
      },
      colors: {
        brand: {
          red: "#E8253A",
          dark: "#b51c2c",
        },
        surface: {
          DEFAULT: "#12121a",
          2: "#1a1a26",
        },
        bg: "#0a0a0f",
      },
    },
  },
  plugins: [],
};
