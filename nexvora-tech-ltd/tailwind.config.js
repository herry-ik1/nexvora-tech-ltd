/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          primary: '#070B1E',
          secondary: '#0F172A',
          soft: '#1E293B',
          deep: '#030712',
        },
        accent: '#533AFD',
        cyan: '#00D4FF',
        gold: '#FDBA74',
        rose: '#FF4D8D',
        textPrimary: '#F8FAFC',
        textSecondary: '#AAB4CF',
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Space Grotesk', 'DM Sans', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        glow: '0 0 44px rgba(83, 58, 253, 0.32), 0 0 80px rgba(0, 212, 255, 0.12)',
        card: '0 24px 80px rgba(0, 0, 0, 0.42)',
        lift: '0 32px 110px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'grid-dots': 'radial-gradient(circle at 1px 1px, rgba(83,58,253,0.16) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
};
