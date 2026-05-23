export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'navy-900': '#0f172a',
        'accent-purple': '#7c3aed',
        'accent-cyan': '#06b6d4',
        'accent-pink': '#ec4899',
      },
    },
  },
  plugins: [],
}
  