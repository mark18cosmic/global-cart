import type { Config } from 'tailwindcss';

/**
 * Deliberately restrained palette: neutral greys carry the layout and indigo is
 * the single accent. Colour is reserved for meaning (price, stock, WhatsApp).
 * Motion is defined here so every component eases the same way.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4C3A8F',
          dark: '#3D2E74',
          light: '#7C67C8',
          soft: '#F4F2FA',
        },
        accent: '#F0A23C',
        ink: '#1A1A1A',
        muted: '#6B6B6B',
        line: '#E6E6E8',
        surface: '#FFFFFF',
        sand: '#FAFAFA',
        danger: '#C0392B',
        whatsapp: { DEFAULT: '#25D366', ink: '#0B7A3B' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,26,26,.05)',
        lift: '0 4px 16px -4px rgba(26,26,26,.12)',
        float: '0 18px 40px -18px rgba(76,58,143,.35)',
        glow: '0 0 0 1px rgba(76,58,143,.08), 0 12px 32px -12px rgba(76,58,143,.28)',
      },
      transitionTimingFunction: {
        // One easing curve for the whole shop, so motion feels like one hand made it.
        shop: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'slide-in': {
          '0%': { transform: 'translateX(12px)', opacity: '0' },
          '100%': { transform: 'none', opacity: '1' },
        },
        'rise-in': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'none', opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(.96)', opacity: '0' },
          '100%': { transform: 'none', opacity: '1' },
        },
        /** Cart badge acknowledging an add. */
        pop: {
          '0%': { transform: 'scale(.6)' },
          '55%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
        /** Slow drift for the hero's background blobs. */
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(18px,-22px,0) scale(1.08)' },
          '66%': { transform: 'translate3d(-14px,14px,0) scale(.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        /** Skeleton / price sweep. */
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-in': 'fade-in .25s ease-out both',
        'slide-in': 'slide-in .2s ease-out both',
        'rise-in': 'rise-in .45s cubic-bezier(0.22,1,0.36,1) both',
        'scale-in': 'scale-in .35s cubic-bezier(0.22,1,0.36,1) both',
        pop: 'pop .3s cubic-bezier(0.22,1,0.36,1)',
        drift: 'drift 18s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        shimmer: 'shimmer 1.8s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
