/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        campus: {
          green: '#4a7c59',
          lightGreen: '#7fb069',
          beige: '#f5f3e7',
          latte: '#c8b8a2',
          brown: '#6f4e37',
          cream: '#faf8f3',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
