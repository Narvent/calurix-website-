/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#f5f5f5',
        'canvas-soft': '#fafafa',
        'surface-card': '#ffffff',
        'surface-strong': '#f0efed',
        ink: '#0c0a09',
        primary: '#292524',
        'primary-active': '#0c0a09',
        body: '#4e4e4e',
        muted: '#777169',
        hairline: '#e7e5e4',
        'hairline-strong': '#d6d3d1',
        'brand-green': '#2C5F2E',
        'gradient-mint': '#a7e5d3',
        'gradient-peach': '#f4c5a8',
        'gradient-lavender': '#c8b8e0',
        'gradient-sky': '#a8c8e8',
        // Macro colors — ONLY inside phone-mockup graphics / stat chips
        'macro-calories': '#FF6B35',
        'macro-protein': '#E53935',
        'macro-carbs': '#FB8C00',
        'macro-fats': '#1E88E5',
        'macro-water': '#29B6F6',
      },
      fontFamily: {
        display: ['"EB Garamond"', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 16px rgba(0,0,0,0.04)',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
}
