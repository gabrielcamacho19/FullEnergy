/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0A0A0A',
        graphite: '#151515',
        panel: '#1B1B1B',
        smoke: '#8A8A8A',
        volt: '#FF3838',
        flame: '#FF3D2E',
        bone: '#F4F4EF',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Oswald', 'sans-serif'],
        condensed: ['Oswald', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { widest2: '0.35em' },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-rev': 'marquee-rev 34s linear infinite',
        float: 'float 7s ease-in-out infinite',
        pulseglow: 'pulseglow 3.2s ease-in-out infinite',
        scrollhint: 'scrollhint 2s ease-in-out infinite',
        spinSlow: 'spin 14s linear infinite',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'marquee-rev': { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(var(--rot,0deg))' },
          '50%': { transform: 'translateY(-18px) rotate(var(--rot,0deg))' },
        },
        pulseglow: { '0%,100%': { opacity: '0.5' }, '50%': { opacity: '1' } },
        scrollhint: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '70%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
