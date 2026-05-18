/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        acm: {
          blue: '#83CEE2',
          dark: '#003366',
          light: '#E8F0FB',
        },
      },
    },
  },
  plugins: [],
}
