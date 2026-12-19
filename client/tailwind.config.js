/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#050408',
        graphite: {
          950: '#08060d',
          900: '#0e0b16',
          800: '#161122',
          700: '#231b35',
        },
        violet: {
          accent: '#8b5cf6',
          deep: '#6d28d9',
        },
        champagne: {
          100: '#faf1d6',
          200: '#f3e1a6',
          300: '#e8c87a',
          400: '#d4af37',
          500: '#b89128',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 244, 214, 0.08)',
        glowViolet: '0 0 42px -10px rgba(139, 92, 246, 0.42)',
        glowGold: '0 0 42px -10px rgba(212, 175, 55, 0.36)',
      },
      backgroundImage: {
        'radial-obsidian':
          'radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.16), transparent 55%), radial-gradient(circle at 85% 30%, rgba(212, 175, 55, 0.11), transparent 45%)',
      },
    },
  },
  plugins: [],
};
