/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'teal': {
          600: '#1A6B5F',
          700: '#1A6B5F',
          800: '#1A6B5F',
        },
        'yellow': {
          400: '#FDD835',
        },
        'amber': {
          50: '#F8F7F0',
        }
      },
      fontFamily: {
        'Recoleta': ['Recoleta', 'sans-serif'],
        'sans': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

