/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/pages/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#243D67',
        secondary: '#FF9746',
        tertiary: '#E2E1E7',
        accent: '#4F4716',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}