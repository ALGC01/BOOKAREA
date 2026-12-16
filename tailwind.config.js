/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF6EC',
        paper: '#FFFDF8',
        ink: '#2B2118',
        wine: {
          900: '#3E1020',
          700: '#5B1A2B',
          500: '#7A2E40',
        },
        gold: {
          300: '#E2C98F',
          500: '#B8924A',
          700: '#8A6A2E',
        },
        rose: {
          100: '#F7E4E5',
          300: '#E8B4B8',
          500: '#B8677A',
        },
        royal: {
          300: '#7F93C9',
          500: '#1F3A8A',
          700: '#152866',
        },
        silver: {
          200: '#E4E7EC',
          400: '#C0C5CE',
          600: '#6B7280',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
};
