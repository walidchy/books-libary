/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // The palette lives in src/index.css, once for daylight and once for the evening.
      colors: Object.fromEntries(['page', 'surface', 'ink', 'muted', 'line', 'leaf', 'lamp', 'rust'].map(name => [name, `var(--${name})`])),
      fontFamily: { sans: 'var(--sans)', display: 'var(--display)' },
    },
  },
  plugins: [],
};
