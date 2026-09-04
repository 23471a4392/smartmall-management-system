/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FAF7F0',
          100: '#F5F1E8',
          200: '#EADBBA',
          300: '#DFC68C',
          400: '#D4AF37', // Warm champagne gold
          500: '#C9A227', // Muted luxury gold accent
          600: '#B38E1E',
          700: '#8F6F14',
          800: '#6B530E',
          900: '#483709',
          950: '#261D04',
        },
        gold: {
          100: '#FBF4DB',
          200: '#EADBBA',
          300: '#DFC68C',
          400: '#D4AF37', // Champagne
          500: '#C9A227', // Muted gold
          600: '#B38E1E',
          700: '#8F6F14',
        },
        charcoal: {
          950: '#121212',
          900: '#171717', // Primary dark background
          850: '#1C1C1C',
          800: '#242424', // Secondary surface
          750: '#2B2B2B', // Card surface
          700: '#333333', // Border
          600: '#444444',
          500: '#666666',
          400: '#888888',
          300: '#B8B8B8', // Secondary text
          200: '#D4D4D4',
          100: '#EDE7DA',
          50: '#F5F1E8',  // Light surface
        },
        cream: {
          50: '#FAF8F5',
          100: '#F5F1E8',
          200: '#EDE7DA',
          300: '#E2D9C8',
        },
        mall: {
          dark: '#171717',
          surface: '#242424',
          card: '#2B2B2B',
          accent: '#C9A227',
          gold: '#D4AF37',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.2)',
        'glow': '0 0 25px -5px rgba(201, 162, 39, 0.35)',
        'gold': '0 4px 14px 0 rgba(201, 162, 39, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
