/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0052CC',
        'brand-light-blue': '#E6F0FF',
        'brand-dark-blue': '#003D99',
        'brand-green': '#00875A',
        'brand-gray': '#F4F5F7',
        'brand-text': '#172B4D',
        'brand-subtext': '#5E6C84',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
