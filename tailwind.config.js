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
          950: '#230202',
          900: '#350505', // Dark burgundy
          800: '#4B0808', // Deep maroon
          700: '#641010',
          600: '#801818',
          100: '#FBE8E8',
          50: '#FDF2F2',
        },
        gold: {
          900: '#754B0D',
          800: '#9E6913',
          700: '#B87E1C',
          600: '#D9A441', // Antique gold
          500: '#E4B655',
          400: '#F2C45E', // Festive gold
          300: '#F7D788',
          200: '#FAE8B5',
          100: '#FDF5DF',
          50: '#FFFDF7',
        },
        ivory: {
          900: '#54221A', // Dark brown text
          800: '#7A362B',
          200: '#F4E6CA',
          100: '#FFF0D4',
          50: '#FFF7E8',  // Warm ivory
          base: '#FFF7E8',
        },
        cream: {
          base: '#FFFCF4', // White cream
          muted: '#F8F4EC',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Google Sans Flex"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        'google-sans': ['"Google Sans Flex"', 'sans-serif'],
        accent: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'gold-sm': '0 2px 8px -1px rgba(217, 164, 65, 0.15)',
        'gold-md': '0 4px 16px -2px rgba(217, 164, 65, 0.22)',
        'gold-lg': '0 8px 24px -4px rgba(217, 164, 65, 0.3)',
        'maroon-sm': '0 2px 8px -1px rgba(75, 8, 8, 0.2)',
        'maroon-md': '0 6px 20px -2px rgba(75, 8, 8, 0.25)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.25s ease-out forwards',
        slideUp: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        slideDown: 'slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
}
