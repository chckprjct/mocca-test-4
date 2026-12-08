import type { Config } from 'tailwindcss';
import tokens from './styles/tokens.json';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: tokens.color.bg.value,
        primary: tokens.color.primary.value,
        'app-text': tokens.color.text.value,
        accent: tokens.color.accent.value,
      },
      fontFamily: {
        heading: [tokens.font.heading.value, 'serif'],
        body: [tokens.font.body.value, 'sans-serif'],
      },
      borderRadius: {
        token: tokens.radius.default.value,
      },
      boxShadow: {
        token: tokens.shadow.default.value,
      },
      spacing: {
        'token-sm': tokens.spacing.sm.value,
        'token-md': tokens.spacing.md.value,
        'token-lg': tokens.spacing.lg.value,
      },
    },
  },
  plugins: [],
};

export default config;
