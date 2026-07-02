/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F9F6F0',
        graphite: '#323232',
        ink: '#1A1A1A',
        caramel: '#D4B996',
        'caramel-light': '#E4CFB0',
        'caramel-dark': '#B99568',
      },
      fontFamily: {
        sans: ['Onest', 'Inter', 'sans-serif'],
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      borderRadius: {
        soft: '18px',
        pill: '999px',
      },
    },
  },
  plugins: [],
}
