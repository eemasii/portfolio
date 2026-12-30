/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        surface: '#0f1115',
        card: '#14171f',
        line: '#232834',
        fg: '#f3f4f6',
        muted: '#9ca3af',
        accent: {
          DEFAULT: '#3b82f6',
          hover: '#60a5fa',
          soft: 'rgba(59,130,246,0.12)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
