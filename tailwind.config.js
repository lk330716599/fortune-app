/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'red-primary': '#8B0000',
        'red-dark': '#4A0000',
        'gold': '#D4AF37',
        'gold-light': '#F0D68A',
        'cream': '#FFF8F0',
        'paper': '#F5E6D3',
      },
      fontFamily: {
        'title': ['"STKaiti"', '"KaiTi"', '"楷体"', 'serif'],
        'body': ['"STSong"', '"SimSun"', '"宋体"', 'serif'],
      },
      animation: {
        'shake': 'shake 0.5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(5deg)' },
          '75%': { transform: 'rotate(-5deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
