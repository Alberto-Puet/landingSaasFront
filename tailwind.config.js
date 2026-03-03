/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Fuente para párrafos y datos (Inter)
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        // Fuente para títulos (Plus Jakarta Sans)
        heading: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}