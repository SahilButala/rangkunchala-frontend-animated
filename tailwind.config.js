/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Gallery-wall token system — swap for the client's real brand marks later.
        ink: '#121210', // near-black, warm undertone — walls at dusk
        wall: '#EFEBE0', // warm gallery-wall grey, not cream
        paper: '#F7F5EF', // page background
        oxblood: '#7A2B28', // signature accent — catalog red, not terracotta
        brass: '#A6863F', // secondary accent — plate/label metal
        stone: '#C9C2AE', // muted borders, dividers
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
};
