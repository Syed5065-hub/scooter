/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff6600',
          dark: '#d35400',
          light: '#ff944d',
        },
        accent: '#1e293b',
        background: '#f8fafc',
        card: '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 24px 0 rgba(30,41,59,0.08)',
        'card': '0 2px 12px 0 rgba(255,102,0,0.08)',
      },
    },
  },
  plugins: [],
};
