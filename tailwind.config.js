/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pear: {
          50: '#FBFAF4',
          100: '#F2F0DE',
          200: '#E9E5CC',
          300: '#DDD7B7',
          400: '#C9C19A',
          DEFAULT: '#F2F0DE',
        },
        midnight: {
          50: '#EEF2FB',
          100: '#D9E2F5',
          200: '#B3C5EB',
          300: '#7E9AD9',
          400: '#4E6FB8',
          500: '#2A4B96',
          600: '#163776',
          700: '#0C2A66',
          800: '#081F5C',
          900: '#051540',
          DEFAULT: '#081F5C',
        },
        dawn: {
          50: '#F0F7FF',
          100: '#E2EFFF',
          200: '#D0E3FF',
          300: '#B4D2FB',
          400: '#8FB8F2',
          500: '#6A9BE3',
          DEFAULT: '#D0E3FF',
        },
        logo: '#0A78BD',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'ui-rounded', 'system-ui', 'sans-serif'],
        editorial: ['Fredoka', '"Baloo 2"', 'ui-rounded', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, index) => [index, `${index / 100}`]),
      ),
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
        '7xl': '4rem',
      },
      boxShadow: {
        clay: '0 24px 60px -32px rgba(8, 31, 92, 0.34), inset 0 1px 0 rgba(255,255,255,0.82), inset 0 -1px 0 rgba(8,31,92,0.05)',
        'clay-sm':
          '0 12px 30px -18px rgba(8, 31, 92, 0.28), inset 0 1px 0 rgba(255,255,255,0.72)',
        'clay-lg':
          '0 40px 90px -40px rgba(8, 31, 92, 0.4), inset 0 1px 0 rgba(255,255,255,0.85)',
        'clay-dark':
          '0 30px 70px -35px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
        'button': '0 6px 0 rgba(5, 21, 64, 0.22), 0 16px 30px -16px rgba(8,31,92,0.55)',
        'button-hover': '0 9px 0 rgba(5, 21, 64, 0.18), 0 22px 34px -16px rgba(8,31,92,0.45)',
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
        'spin-slower': 'spin 26s linear infinite',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
