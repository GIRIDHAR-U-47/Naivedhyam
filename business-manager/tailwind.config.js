/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          900: '#350505',
          800: '#4B0808',
          700: '#641010',
        },
        gold: {
          400: '#F2C45E',
          500: '#D9A441',
          600: '#B87E1C',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FFF7E8',
          200: '#FFFCF4',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

