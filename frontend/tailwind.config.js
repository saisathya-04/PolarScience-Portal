/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        polar: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        navy: {
          800: '#0b1e36',
          900: '#061325',
          950: '#030a14',
        },
        glacier: {
          light: '#e6f7ff',
          cyan: '#00d2ff',
          deep: '#004b7a',
        },
        aurora: {
          green: '#10b981',
          teal: '#14b8a6',
          purple: '#8b5cf6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'polar': '0 4px 20px -2px rgba(2, 132, 199, 0.12)',
        'frost': '0 8px 32px 0 rgba(31, 38, 135, 0.08)',
        'glow': '0 0 15px rgba(56, 189, 248, 0.35)',
      },
      backgroundImage: {
        'polar-gradient': 'linear-gradient(135deg, #07192f 0%, #0c2b4e 50%, #0b3d68 100%)',
        'ice-gradient': 'linear-gradient(135deg, #e0f2fe 0%, #f0fdfa 100%)',
      }
    },
  },
  plugins: [],
}
