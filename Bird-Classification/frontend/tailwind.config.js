/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#059669',
        'brand-light-green': '#ECFDF5',
        'brand-orange': '#F59E0B',
        'brand-pink': '#EC4899',
        'brand-gray': '#F1F5F9',
        'brand-bg-light': '#F8FAFC',
        'brand-dark-text': '#0F172A',
        'brand-text': '#334155',
        'brand-subtext': '#64748B',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
