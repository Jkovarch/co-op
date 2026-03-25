/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#6C63FF',
          secondary: '#FF6584',
          accent: '#43D9A3',
        },
      },
      animation: {
        'check-bounce': 'checkBounce 0.4s ease-out',
        'fade-slide-out': 'fadeSlidOut 0.5s ease-out forwards',
        'slide-in': 'slideIn 0.3s ease-out',
        'bounce-in': 'bounceIn 0.4s ease-out',
      },
      keyframes: {
        checkBounce: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
          '100%': { transform: 'scale(1)' },
        },
        fadeSlidOut: {
          '0%': { opacity: '1', transform: 'translateX(0)', maxHeight: '200px' },
          '100%': { opacity: '0', transform: 'translateX(20px)', maxHeight: '0', marginBottom: '0', padding: '0' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '70%': { transform: 'scale(1.05)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
