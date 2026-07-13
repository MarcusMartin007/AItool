import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#07111f',
        navy: '#0b1630',
        slateblue: '#17213d',
        cobalt: '#2563eb',
        ember: '#d99a2b',
        bone: '#f7f3ea',
        mist: '#e8edf7',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        display: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px rgba(37, 99, 235, 0.28)',
        panel: '0 24px 80px rgba(7, 17, 31, 0.18)',
      },
    },
  },
  plugins: [],
};

export default config;
