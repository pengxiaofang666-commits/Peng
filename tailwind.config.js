/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: '#1E3A5F',
        accent: '#FF6B35',
        background: '#F5F7FA',
        'chat-bg': '#FAFBFC'
      }
    },
  },
  plugins: [],
};
