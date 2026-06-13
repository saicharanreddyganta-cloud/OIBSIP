/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#D1410C',
        secondary: '#1a1a1a',
        accent: '#FFB84D',
      },
    },
  },
  plugins: [],
};
