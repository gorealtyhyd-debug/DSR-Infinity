import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        merlot: { DEFAULT: '#340D1A', deep: '#230811', night: '#16050C' },
        foam: '#F6F3E8',
        latte: '#B5A391',
        taupe: '#6E5A55',
        sand: '#ECE5D8',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { eyebrow: '.34em', label: '.2em' },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'none' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { rise: 'rise .9s ease both', marquee: 'marquee 36s linear infinite' },
    },
  },
  plugins: [],
};
export default config;
