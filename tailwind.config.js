/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        gold: {
          50: '#fff9e6',
          100: '#ffefbf',
          400: '#ffd066',
          500: '#ffc107',
          600: '#cc9a06',
        }
      }
    },
  },
  plugins: [],
}
