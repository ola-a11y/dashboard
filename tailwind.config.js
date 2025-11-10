/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'custom': '13px 13px 20px #cbced1, -13px -13px 20px #ffffff',
        'custom2': 'inset 3px 3px 3px #cbced1,inset -3px -3px 3px #ffffff',
        'custom3': '5px 5px 5px #252b4a,inset 5px 5px 5px rgba(255,255,255,0,55),inset -6px -6px 10px rgba(255,255,255,1)',
      },
    },
  },
  plugins: [],
}