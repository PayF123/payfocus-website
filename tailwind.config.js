/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F0F7FF',
        ice: {
          50: '#F5FAFF',
          100: '#EBF4FF',
          200: '#DBEAFE',
        },
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#1E293B',
          muted: '#475569',
          subtle: '#64748B',
        },
        brand: {
          purple: '#022873',
          purpleDark: '#001F3F',
          purpleSoft: '#EBF4FF',
          purpleBorder: '#C2D2F2',
          gold: '#D97706',
          goldBright: '#F59E0B',
          goldSoft: '#FFFBEB',
          goldBorder: '#FDE68A',
        },
        emerald: {
          status: '#059669',
          soft: '#ECFDF5',
        },
        hairline: '#DCE7F5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.025em',
        tighter: '-0.02em',
      },
    },
  },
  plugins: [],
};
