/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1e3a8a',
          gray: '#f3f4f6',
          orange: '#ea580c',
          orangeHover: '#c2410c',
        }
      }
    },
  },
  plugins: [],
}