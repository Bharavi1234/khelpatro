/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kkk: {
          teal: '#128487',
          'teal-dark': '#0E6B6E',
          'teal-soft': '#ECF6F6',
        },
        nepal: {
          crimson: '#DC143C',
          'crimson-dark': '#B81031',
          blue: '#003893',
          'blue-dark': '#002A70',
        },
        ink: {
          DEFAULT: '#141C24',
          muted: '#55606E',
          subtle: '#75808E',
        },
        paper: {
          DEFAULT: '#FFFFFF',
          soft: '#F6F7F9',
          line: '#E3E7EC',
        },
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
