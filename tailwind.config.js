/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0B1C2E',
        'bg-darker': '#07101a',
        'paper': '#F7F2E7',
        'gold': '#E6C09A',
        'gryffindor': '#7B0F0F',
        'slytherin': '#0F5A2B',
        'ravenclaw': '#0F2F5A',
        'hufflepuff': '#A87F0F',
      },
      fontFamily: {
        'display': ['"Cinzel Decorative"', 'serif'],
        'body': ['Lato', 'system-ui', 'sans-serif'],
        'handwritten': ['"Cinzel"', 'serif'],
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      },
      transitionDuration: {
        '1500': '1500ms',
      },
      animation: {
        'blink': 'blink 1s steps(2, start) infinite',
        'float': 'float 3s ease-in-out infinite',
        'fadeIn': 'fadeIn 1.5s ease-in forwards',
        'fadeInUp': 'fadeInUp 1.2s ease-out forwards',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'ping': 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'handwriting': 'handwriting 0.1s infinite alternate',
      },
      keyframes: {
        blink: {
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { 
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        ping: {
          '75%, 100%': {
            transform: 'scale(2)',
            opacity: '0'
          }
        },
        pulse: {
          '50%': { opacity: '.5' }
        },
        handwriting: {
          '0%': { transform: 'translateX(-0.3px) translateY(-0.3px) rotate(-0.1deg)' },
          '25%': { transform: 'translateX(0.3px) translateY(-0.3px) rotate(0.1deg)' },
          '50%': { transform: 'translateX(-0.3px) translateY(0.3px) rotate(-0.1deg)' },
          '75%': { transform: 'translateX(0.3px) translateY(0.3px) rotate(0.1deg)' },
          '100%': { transform: 'translateX(-0.3px) translateY(-0.3px) rotate(-0.1deg)' },
        }
      },
    },
  },
  plugins: [],
}
