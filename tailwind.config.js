/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#c5a880',      // Premium Champagne/Gold
          goldLight: '#e2d5c3', // Lighter gold
          goldDark: '#9b7f58',  // Darker gold
          bgDark: '#080808',     // Deepest rich black
          bgCard: '#141414',     // Slightly lighter dark grey for cards
          textLight: '#f5f5f5',  // Off-white for high contrast text
          textMuted: '#a0a0a0',  // Muted gray
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
