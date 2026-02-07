/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        script: ['Caveat', 'cursive'],
        heading: ['Dancing Script', 'cursive'],
      },
      colors: {
        pastel: {
          pink: '#FFB6D9',
          'pink-light': '#FFC0CB',
          'pink-pale': '#FFE4E1',
          lavender: '#E6D5E6',
          'lavender-light': '#D8B5D8',
          'lavender-pale': '#F0E6F6',
          peach: '#FFDAB9',
          'peach-light': '#FFD7BE',
          'peach-pale': '#FFEFD5',
          mint: '#C1E1DC',
          'mint-light': '#B5E7E0',
          'mint-pale': '#E0F7F6',
          cream: '#FFF8F0',
          'cream-light': '#FFFAED',
          rose: '#FF69B4',
          'rose-light': '#FFB6D9',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-gentle': 'pulse-gentle 2s ease-in-out infinite',
        'bounce-gentle': 'bounce-gentle 1.5s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'fall': 'fall 4s linear forwards',
        'heart-beat': 'heart-beat 1.3s ease-in-out infinite',
        'fadeIn': 'fadeIn 0.6s ease-in forwards',
        'fadeOut': 'fadeOut 0.6s ease-out forwards',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'rain': 'rain 5s linear infinite',
        'spinning-hearts': 'spinning-hearts 4s linear infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'spiral': 'spiral 3s ease-in-out infinite',
        'explode': 'explode 0.6s ease-out forwards',
        'heart-burst': 'heart-burst 0.8s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-gentle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.1)' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        fall: {
          '0%': { transform: 'translateY(-100vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
        'heart-beat': {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.3)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.3)' },
          '70%': { transform: 'scale(1)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        rain: {
          '0%': { transform: 'translateY(-100px)', opacity: '1' },
          '100%': { transform: 'translateY(100vh)', opacity: '0.5' },
        },
        'spinning-hearts': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,105,180,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255,105,180,0.7)' },
        },
        spiral: {
          '0%': { transform: 'rotate(0deg) scale(1)' },
          '50%': { transform: 'rotate(180deg) scale(1.2)' },
          '100%': { transform: 'rotate(360deg) scale(1)' },
        },
        explode: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        'heart-burst': {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '50%': { transform: 'scale(1.5) rotate(180deg)', opacity: '0.8' },
          '100%': { transform: 'scale(2) rotate(360deg)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { filter: 'drop-shadow(0 0 10px rgba(255,105,180,0.5))' },
          '50%': { filter: 'drop-shadow(0 0 25px rgba(255,105,180,0.9))' },
        },
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
};
