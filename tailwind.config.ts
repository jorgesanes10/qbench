import { type Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './src/components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        background: 'var(--background)',
      },
      // borderRadius: {
      //   sm: designTokens.radius.sm,
      //   md: designTokens.radius.md,
      //   lg: designTokens.radius.lg,
      // },
      // fontSize: {
      //   base: designTokens.fontSize.base,
      //   lg: designTokens.fontSize.lg,
      // },
    },
  },
};

export default config;
