/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0B0D10',
          surface: '#15181D',
          elevated: '#1C2026',
        },
        border: 'rgba(255,255,255,0.08)',
        accent: {
          DEFAULT: '#FF4A1C',
          light: '#FF6B3D',
          dark: '#D93A10',
        },
        text: {
          primary: '#FFFFFF',
          muted: '#A7ADB6',
        },
      },
      borderColor: {
        DEFAULT: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Urbanist', 'sans-serif'],
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at 72% 42%, #68250a 0%, #240f07 42%, #0B0D10 78%)',
        'auth-radial':
          'radial-gradient(circle at 20% 20%, rgba(255, 74, 28, 0.16) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(255, 107, 61, 0.12) 0%, transparent 50%)',
      },
      boxShadow: {
        'accent-glow': '0 0 28px rgba(255, 74, 28, 0.45)',
        'accent-soft': '0 8px 32px rgba(255, 74, 28, 0.25)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
