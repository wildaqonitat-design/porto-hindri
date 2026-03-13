/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
          sans: ['Poppins', 'sans-serif'],
      },
      colors: {
          pastel: {
              pink: '#FADADD',
              dark: '#F08080',
              bg: '#FFF5F6',
              gray: '#808080',
              card: '#FFFFFF'
          }
      }
    }
  },
  plugins: [],
}
