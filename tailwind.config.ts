import type { Config } from 'tailwindcss';

/**
 * Deliberately restrained palette: neutral greys carry the layout and indigo is
 * the single accent. Colour is reserved for meaning (price, stock, WhatsApp).
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4C3A8F',
          dark: '#3D2E74',
          soft: '#F4F2FA',
        },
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
      },
      keyframes: {
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'slide-in': { '0%': { transform: 'translateX(12px)', opacity: '0' }, '100%': { transform: 'none', opacity: '1' } },
      },
      animation: {
        'fade-in': 'fade-in .25s ease-out both',
        'slide-in': 'slide-in .2s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
