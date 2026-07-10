/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        spotify: {
          green: "#1DB954",
          "green-light": "#1ed760",
          black: "#121212",
          "gray-dark": "#181818",
          "gray-mid": "#282828",
          "gray-light": "#b3b3b3",
          "gray-lighter": "#a7a7a7",
          white: "#ffffff",
        },
      },
      fontFamily: {
        spotify: [
          "Circular",
          "Helvetica Neue",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
