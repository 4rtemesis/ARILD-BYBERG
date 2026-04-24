import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#edf2f9',
          100: '#d2def4',
          200: '#a5bde9',
          300: '#7799da',
          400: '#5079c8',
          500: '#3360b0',
          600: '#274891',
          700: '#1c3473',
          800: '#122358',
          900: '#0a173d',
        },
        warm: {
          50: '#fef6ee',
          100: '#fde6ce',
          200: '#fac89d',
          300: '#f5a468',
          400: '#ef7f3a',
          500: '#e56115',
          600: '#c14d0e',
          700: '#9d3b0b',
          800: '#7d2d09',
          900: '#652207',
        },
      },
    },
  },
  plugins: [],
}

export default config
