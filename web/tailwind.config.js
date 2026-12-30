/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kp: {
          blue: '#0752C7',
          'blue-dark': '#053F9B',
          'blue-light': '#EBF2FD',
          navy: '#101D3B',
          'navy-soft': '#1B2D55',
          red: '#E33437',
          'red-light': '#FDECEC',
          bg: '#F5F7FC',
          card: '#FFFFFF',
          border: '#E2E7F0',
          muted: '#788398',
          success: '#0D9488',
          amber: '#D97706',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans Devanagari"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Noto Sans Devanagari"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 29, 59, 0.05), 0 1px 2px rgba(16, 29, 59, 0.03)',
        'card-hover': '0 8px 24px rgba(16, 29, 59, 0.08), 0 2px 6px rgba(16, 29, 59, 0.04)',
        banner: '0 12px 32px rgba(7, 82, 199, 0.22)',
        nav: '0 -2px 12px rgba(16, 29, 59, 0.06)',
      },
      borderRadius: {
        card: '16px',
      },
    },
  },
  plugins: [],
};
