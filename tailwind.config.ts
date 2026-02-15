import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        cream: {
          50: '#fefdfb',
          100: '#fef9f2',
          200: '#fcf3e5',
          300: '#f9ead0',
          400: '#f5ddb0',
          500: '#f0ce8e',
          600: '#e8b865',
          700: '#d99b3d',
          800: '#b47b29',
          900: '#8e5f1f',
        },
        brown: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0beb2',
          400: '#d69f8d',
          500: '#cd7f66',
          600: '#ba6247',
          700: '#a05038',
          800: '#85442f',
          900: '#6f3a28',
        },
      },
    },
  },
  plugins: [],
}
export default config
