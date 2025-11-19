/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563eb',
          foreground: '#ffffff',
          light: '#dbeafe',
          dark: '#1d4ed8',
        },
        surface: '#0f172a',
        card: '#1e293b',
      },
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.35)',
      },
    },
  },
  plugins: [],
};

