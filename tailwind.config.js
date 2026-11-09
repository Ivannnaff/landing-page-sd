/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#faf9f5',
        'paper-deep': '#f0eee6',
        ink: '#141413',
        'ink-soft': '#68635d',
        rule: '#e5e0d8',
        accent: '#9c3f22',
      },
      fontFamily: {
        serif: ['Newsreader', 'serif'],
        sans: ['IBM Plex Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
