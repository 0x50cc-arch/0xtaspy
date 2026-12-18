/** @type {import('tailwindcss').config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['DM Mono', 'Courier New', 'Courier', 'monospace'],
        serif: ['Georgia', 'Times New Roman', 'Times', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#010a2d',
        secondary: '#723306',
        accent: '#FB923C',
        surface: '#0f172a',
        'surface-light': '#fff',
        'fg-muted': '#64748b',
        'fg': '#0f172a',
        'brand-red-coral': '#dc2626',
        'brand-blue': '#0677af',
        'brand-green': '#059669',
        'brand-orange': '#d97706',
        'brand-purple': '#a855f6',
        'brand-neutral': '#b0a898',
        'brand-white': '#fff',
        'button-primary-default': '#ff444f',
        'button-primary-hover': '#eb3e48',
        'button-secondary-default': '#010a2d',
        'button-tertiary-default': 'transparent',
      }
    }
  },
  plugins: []
}
