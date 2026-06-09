/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: '#0f172a',
          foreground: '#0f172a',
          muted: '#64748b',
          surface: '#f8fafc',
          elevated: '#ffffff',
          primary: '#1a2b7e',
          'primary-dark': '#0f1a52',
          'primary-soft': '#243799',
          navy: '#243799',
          'navy-soft': '#2f4499',
          accent: '#6b7cff',
          'accent-soft': '#94a3ff',
          /** @deprecated uyumluluk — accent ile aynı */
          gold: '#6b7cff',
          dark: '#101935',
          light: '#f1f5f9',
          red: '#E30613',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'display-sm': ['2.75rem', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '700' }],
        display: ['3.25rem', { lineHeight: '1.06', letterSpacing: '-0.035em', fontWeight: '700' }],
      },
      boxShadow: {
        premium:
          '0 20px 50px -18px rgba(15, 23, 42, 0.2), 0 8px 16px -8px rgba(15, 23, 42, 0.12)',
        'premium-lg':
          '0 28px 64px -24px rgba(15, 23, 42, 0.25), 0 12px 24px -12px rgba(26, 43, 126, 0.15)',
        soft:
          '0 2px 8px rgba(15, 23, 42, 0.04), 0 12px 32px rgba(15, 23, 42, 0.08)',
        nav: '0 12px 40px rgba(15, 23, 42, 0.15)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      keyframes: {
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'float-soft': 'float-soft 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
