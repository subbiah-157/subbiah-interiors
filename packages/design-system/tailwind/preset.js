/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#14213D',
          950: '#060639',
          900: '#0B2154',
          800: '#14213D',
          700: '#1E3056',
        },
        ivory: {
          DEFAULT: '#F5F0E8',
          50: '#FAF7F2',
          100: '#F5F0E8',
          200: '#F2F2F2',
          300: '#E5DDD0',
        },
        gold: {
          DEFAULT: '#C6A477',
          light: '#D8BE9A',
          dark: '#A88659',
        },
      },
      fontFamily: {
        serif: ['"Barlow"', 'system-ui', 'sans-serif'],
        sans: ['"Ubuntu"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 4px 20px -2px rgba(11, 33, 84, 0.06)',
        elevated: '0 16px 40px -8px rgba(11, 33, 84, 0.16)',
      },
    },
  },
};
