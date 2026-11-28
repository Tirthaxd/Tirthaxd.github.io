/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './404.html', './main.js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        charcoal: {
          950: '#161212',
          900: '#221C1C',
          800: '#2E2626',
          700: '#3D3333',
        },
        burgundy: {
          600: '#9B1B1B',
          700: '#821616',
          800: '#681111',
        },
        royal: {
          500: '#2563EB',
          600: '#1D4ED8',
          400: '#60A5FA',
          300: '#7DD3FC',
        }
      }
    }
  }
};
