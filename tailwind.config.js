/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        myorange: 'rgba(255, 131, 16, 1)',
      },
      fontFamily: {
        inria: ['"Inria Serif"', 'serif'],
      },
    },
  },
  plugins: [],
}
