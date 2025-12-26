module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'gradient': 'gradient 3s ease infinite',
        'confetti': 'confettiFall 5s linear forwards',
        'jump-in': 'jumpIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 8s linear infinite',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-100vh) rotate(0deg)' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)' },
        },
        jumpIn: {
          '0%': { opacity: '0', transform: 'scale(0.3) translateY(100px)' },
          '50%': { opacity: '1', transform: 'scale(1.1) translateY(-20px)' },
          '100%': { transform: 'scale(1) translateY(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(10deg)' },
          '66%': { transform: 'translateY(10px) rotate(-10deg)' },
        },
      },
      fontFamily: {
        'comic': ['Comic Neue', 'cursive'],
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
}