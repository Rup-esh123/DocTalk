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
          aqua: '#34F6F2',
          sky: '#78E3FD',
          lightAqua: '#D1F5FF',
          bg: '#EEF8FF',
          teal: '#00A896',
          tealDark: '#008B7A',
          tealLight: '#E6FAF8',
          navy: '#102A4C',
          navyDark: '#0A1D37',
          darkText: '#152C49',
          mutedText: '#64748B',
          borderLight: '#DCEBFA',
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(16, 42, 76, 0.06)',
        'card-hover': '0 10px 25px -4px rgba(16, 42, 76, 0.1)',
        'floating': '0 12px 36px 0 rgba(16, 42, 76, 0.08)',
      }
    },
  },
  plugins: [],
}
