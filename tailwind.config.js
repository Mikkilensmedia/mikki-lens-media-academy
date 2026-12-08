/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        charcoal: '#171717',
        academy: '#E5871C',
        warm: '#F5F2EC',
        neutralgrey: '#777777',
        darkbg: '#101010',
        muted: '#F0EEE9',
        border: '#E5E1DA'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        editorial: ['Playfair Display', 'serif']
      }
    }
  },
  plugins: []
};
