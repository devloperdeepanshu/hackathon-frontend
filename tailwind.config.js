// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7E22CE',
        secondary: '#3B82F6',
        accent: '#F97316',
        dark: '#0F172A',
        light: '#F8FAFC',
        navy: '#1E293B',
        deepPurple: '#1E1B4B', // renamed to avoid overwriting Tailwind purple.950
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'text-glow': 'textGlow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #7E22CE, 0 0 10px #7E22CE, 0 0 15px #7E22CE' },
          '100%': { boxShadow: '0 0 10px #7E22CE, 0 0 20px #7E22CE, 0 0 30px #7E22CE' },
        },
        textGlow: {
          '0%': { textShadow: '0 0 5px #0ff, 0 0 10px #0ff' },
          '100%': { textShadow: '0 0 20px #0ff, 0 0 40px #0ff' },
        },
      },
    },
  },
  plugins: [],
}
