const v = (name) => `rgb(var(--${name}) / <alpha-value>)`
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        white: v('white'),
        gray: Object.fromEntries(shades.map((n) => [n, v(`gray-${n}`)])),
      },
    },
  },
  plugins: [],
}
