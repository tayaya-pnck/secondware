/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e3ebe3',
          200: '#c5d8c5',
          300: '#a3c4a3',
          400: '#7eb07e',
          500: '#6B8E6B',
          600: '#5a7a5a',
          700: '#4a654a',
          800: '#3a513a',
          900: '#2a3d2a',
        },
        warm: {
          50: '#fef3f0',
          100: '#fde4df',
          200: '#fbc8c0',
          300: '#f9aba0',
          400: '#f78f81',
          500: '#E07A5F',
          600: '#d06a4f',
          700: '#b55a3f',
          800: '#9a4a32',
          900: '#7f3b26',
        },
        cream: '#FAF9F6',
        charcoal: '#2D2D2D',
        light: '#F5F5F5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}