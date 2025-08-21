/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // enables dark mode via class
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // important for React+TS
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
