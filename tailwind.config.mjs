import typography from '@tailwindcss/typography';
import motion from 'tailwindcss-motion';
import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        afacad: 'var(--font-afacad-flux)',
        sans: 'var(--font-geist)',
        mono: 'var(--font-geist-mono)'
      },
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        background: 'rgb(var(--color-background) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)'
      }
    },
    screens: defaultTheme.screens
  },
  plugins: [motion, typography]
};
