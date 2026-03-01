/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        'dark-green': '#182102',
        'gold':        '#c8a863',
        'bright-gold': '#ffcc5e',
        'light-gold':  '#ffde96',
        'dark-brown':  '#1b1207',
        'dark':        '#141414',
      },
      fontFamily: {
        heading:   ['"Carter One"', 'cursive'],
        countdown: ['Coolvetica', 'sans-serif'],
        body:      ['Inter', 'sans-serif'],
      },
    },
  },
};
