/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enables dark mode via class toggling
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // Set Montserrat as default
      },
    },
  },
  plugins: [],
}