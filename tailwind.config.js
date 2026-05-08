/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        samurai: {
          bg: "#0d0d0d",
          accent: "#d97706", // yellow-600
          gold: "#eab308", // yellow-500
          red: "#dc2626", // red-600
        }
      },
      fontFamily: {
        'cinematic': ['Inter', 'sans-serif'],
      },
      writingMode: {
        'vertical-rl': 'vertical-rl',
      }
    },
  },
  plugins: [],
}
