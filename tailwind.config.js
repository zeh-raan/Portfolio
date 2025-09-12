import { transform } from 'typescript';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  extend: {
    keyframes: {
      lift: {
        '0%'   : { transform: 'translateY(100%)', opacity: '0' },
        '100%' : { transform: 'translateY(0)',    opacity: '1' }
      },
    },
    animation: {
      lift: 'lift 0.8s ease-out forwards'
    }
  },
  plugins: [],
};