import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './client/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#000000',
        'accent-cyan': '#00ffff',
        'accent-purple': '#b967ff',
        'text-primary': '#ffffff',
        'text-secondary': '#cccccc',
        'text-muted': '#888888',
        'surface-dark': '#1a1a1a',
        'surface-darker': '#0f0f0f',
        'border-color': '#333333',
      },
      fontFamily: {
        'heading': ['JetBrains Mono', 'monospace'],
        'body': ['Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'grid-move': 'grid-move 20s linear infinite',
        'spin': 'spin 1s linear infinite',
        'in': 'in 0.2s ease-out',
        'slide-in-from-top-2': 'slide-in-from-top-2 0.2s ease-out',
      },
      keyframes: {
        'grid-move': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 50px' },
        },
        'spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'in': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-from-top-2': {
          '0%': { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 255, 255, 0.3)',
        'purple': '0 0 20px rgba(185, 103, 255, 0.3)',
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;