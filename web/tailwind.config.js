/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B1528',
          'navy-elevated': '#13233F',
          'navy-deep': '#071020',
          turquoise: '#087F8C',
          'turquoise-bright': '#1499A8',
          crimson: '#C81E3A',
          'crimson-dark': '#B6092F',
        },
        surface: {
          light: '#ECEEF2',
          'light-alt': '#E2E8F0',
          card: '#F8FAFC',
          white: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#0B1528',
          muted: '#3E494A',
          subtle: '#64748B',
          light: '#D8E3F6',
        },
        kkk: {
          teal: '#087F8C',
          'teal-dark': '#00646F',
          'teal-soft': '#EFFDFF',
        },
        nepal: {
          crimson: '#C81E3A',
          'crimson-dark': '#B6092F',
          blue: '#102347',
          'blue-dark': '#0B1528',
        },
        paper: {
          DEFAULT: '#FFFFFF',
          soft: '#F4F6F9',
          line: '#D6DFEB',
        },
      },
      fontFamily: {
        display: ['Alatsi', 'Instrument Sans', 'system-ui', 'sans-serif'],
        headline: ['Alatsi', 'Instrument Sans', 'system-ui', 'sans-serif'],
        sans: ['Instrument Sans', 'system-ui', 'sans-serif'],
        label: ['"Spline Sans Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
