/** @type {import('next').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#F0F9FA',
          100: '#E6F3F5',
          200: '#C2E3E8',
          500: '#2A9D8F',
          700: '#006D77',
          800: '#00545C',
          900: '#003B40',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F4EFEB',
          200: '#EAE0D5',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};