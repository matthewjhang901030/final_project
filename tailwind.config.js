/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#0B0F19',
        surface: '#131A2A',
        ivory: '#F8FAFC',
        slateMuted: '#94A3B8',
        mint: '#2EE59D',
        coral: '#FF6B4A',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif TC"', 'Georgia', 'serif'],
        sans: ['Inter', '"Noto Sans TC"', '"PingFang TC"', '"Microsoft JhengHei"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Noto Sans TC"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderColor: {
        editorial: 'rgba(248, 250, 252, 0.12)',
      },
      boxShadow: {
        mintGlow: '0 0 32px -6px rgba(46, 229, 157, 0.28)',
        coralGlow: '0 0 32px -6px rgba(255, 107, 74, 0.28)',
        surfaceCard: '0 20px 50px -20px rgba(0, 0, 0, 0.7)',
      },
      keyframes: {
        marqueeLeft: {
          '0%': { transform: 'translate3d(0%, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marqueeLeft 32s linear infinite',
        floatSlow: 'floatSlow 5s ease-in-out infinite',
        pulseSoft: 'pulseSoft 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
