/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          doctor: '#2E5BFF',
          patient: '#10B981',
        },
        secondary: {
          doctor: '#4C7FFF',
          patient: '#34D399',
        },
      },
    },
  },
  plugins: [],
}

