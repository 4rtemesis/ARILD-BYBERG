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
      },
    },
  },
  plugins: [],
}

export default config
