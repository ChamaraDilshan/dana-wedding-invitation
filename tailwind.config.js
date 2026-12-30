/** @type {import('tailwindcss').Config} */

// Colours come from CSS variables that main.jsx sets from the active event's
// theme (src/data/config.js), so the same components can look like the
// Wedding card or the Homecoming card.
const themed = (name) => `rgb(var(--c-${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: themed('paper'),     // page background
        ink: themed('ink'),         // main text
        primary: themed('primary'), // buttons + small coloured text
        accent: themed('accent'),   // big script names, numbers
        gold: themed('gold'),       // borders and ornaments
      },
      fontFamily: {
        script: ['"Pinyon Script"', 'cursive'],
        caps: ['Cinzel', 'serif'],
        display: ['"Cormorant Garamond"', 'serif'],
      },
    },
  },
  plugins: [],
}
