/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        'ocean': '#0077b6',
        'teal': '#00b4d8',
        'white': '#f8f9fa',
        'gray-soft': '#d9d9d9',
      },
      fontFamily: {
        'display': ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
