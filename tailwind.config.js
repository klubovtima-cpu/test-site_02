/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './privacy.html'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FFF9FA',
          100: '#FFF0F2',
          200: '#F3D1D6',
        },
        charcoal: '#1A1A1A',
        burgundy: {
          DEFAULT: '#8C3A48',
          dark: '#6E2C38',
          light: '#A8525F',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
