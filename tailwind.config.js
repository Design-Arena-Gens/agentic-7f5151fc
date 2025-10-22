/****** Tailwind v3 compatible config ******/
/**
 * Note: We used minimal custom CSS and utility classes to avoid reliance on @apply in prod.
 */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
