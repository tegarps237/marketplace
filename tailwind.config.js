/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: { extend: { colors: { accent: '#0071e3', neutral:'#6b7280' }, fontFamily: { inter: ['Inter','system-ui'] } } },
  plugins: [],
}
