import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        'sans-ed': ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        'mono-ed': ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#FBF7EC',
        ivory: '#F5EEDF',
        ink: '#2B2233',
        graphite: '#6A6072',
        lav: '#C7B8E8',
        blush: '#F3BFC8',
        butter: '#F3DC85',
        stem: '#7F9A74',
        'lav-wash': '#E8E0F4',
        'blush-wash': '#F9E3E5',
        'butter-wash': '#F8EFC4',
      },
    },
  },
  plugins: [],
} satisfies Config;
