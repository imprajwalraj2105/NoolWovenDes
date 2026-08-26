/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nool: {
          cream: '#FAF7F2',
          'cream-light': '#FDFBF7',
          'cream-dark': '#F0E7DA',
          sand: '#E6DCC9',
          'sand-dark': '#D5C7AF',
          burgundy: '#58111A',
          'burgundy-dark': '#380A10',
          'burgundy-light': '#7E1C28',
          'burgundy-subtle': '#F8EDEE',
          forest: '#18301B',
          'forest-light': '#274D2C',
          'forest-subtle': '#ECF3ED',
          indigo: '#182538',
          'indigo-light': '#273B56',
          'indigo-subtle': '#EDF2F7',
          gold: '#C5A059',
          'gold-light': '#E8D4A2',
          'gold-dark': '#9A7731',
          'gold-subtle': '#FAF5E8',
          copper: '#B8683D',
          charcoal: '#22201E',
          'charcoal-light': '#3D3A36',
          muted: '#7A746E',
          border: '#E8E1D5',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Outfit', 'system-ui', 'sans-serif'],
        script: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'weave-pattern': "radial-gradient(rgba(197, 160, 89, 0.08) 1px, transparent 0)",
        'subtle-grid': "linear-gradient(to right, rgba(88, 17, 26, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(88, 17, 26, 0.03) 1px, transparent 1px)",
      },
      boxShadow: {
        'nool-sm': '0 2px 8px -2px rgba(88, 17, 26, 0.06), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'nool-md': '0 8px 24px -4px rgba(88, 17, 26, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
        'nool-lg': '0 16px 40px -8px rgba(88, 17, 26, 0.12), 0 8px 20px -4px rgba(0, 0, 0, 0.06)',
        'nool-gold': '0 8px 25px -4px rgba(197, 160, 89, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer': 'shimmer 2.5s infinite linear',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      }
    },
  },
  plugins: [],
}
