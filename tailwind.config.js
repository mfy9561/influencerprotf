/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        accent: ["'Italiana'", "serif"],
      },
      colors: {
        brand: {
          pink:     '#C4365A',
          rose:     '#A8294A',
          blush:    '#E8527A',
          terracotta: '#C4714A',
          gold:     '#C9A96E',
          dark:     '#080808',
          charcoal: '#111111',
          surface:  '#181818',
          card:     '#141414',
          warm:     '#F0EDE8',
          muted:    '#6B6358',
        }
      },
      animation: {
        'float':      'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 5s ease-in-out infinite',
        'marquee':    'marqueeScroll 28s linear infinite',
        'grain':      'grain 0.8s steps(1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        marqueeScroll: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%':  { transform: 'translate(-2%, -3%)' },
          '20%':  { transform: 'translate(3%, 2%)' },
          '30%':  { transform: 'translate(-1%, 4%)' },
          '40%':  { transform: 'translate(2%, -1%)' },
          '50%':  { transform: 'translate(-3%, 3%)' },
          '60%':  { transform: 'translate(1%, -2%)' },
          '70%':  { transform: 'translate(-2%, 1%)' },
          '80%':  { transform: 'translate(3%, -3%)' },
          '90%':  { transform: 'translate(-1%, 2%)' },
        },
      },
    },
  },
  plugins: [],
}
