const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')

/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: ['class'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        scroll: {
          to: {
            transform: 'translate(calc(-50% - 0.5rem))',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        scroll:
          'scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite',
      },
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'var(--font-inter)', ...fontFamily.sans],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        primary: {
          50: '#fff9ed',
          100: '#fff1d4',
          200: '#ffdfa8',
          300: '#ffc770',
          400: '#ffa337',
          500: '#ff8710',
          600: '#f36c06',
          700: '#c75007',
          800: '#9e3f0e',
          900: '#7f360f',
          950: '#451905',
        },
        gray: colors.gray,
        brandPrimary: '#F36C06',
        shell: {
          bg: 'var(--shell-background)',
          fg: 'var(--shell-foreground)',
          muted: 'var(--shell-muted)',
          'muted-fg': 'var(--shell-muted-foreground)',
          border: 'var(--shell-border)',
          brand: 'var(--shell-brand)',
          accent: 'var(--shell-sidebar-accent)',
          ring: 'var(--shell-ring)',
        },
        fp: {
          bg: 'var(--fp-bg)',
          surface: 'var(--fp-surface)',
          raised: 'var(--fp-raised)',
          ink: 'var(--fp-ink)',
          ink2: 'var(--fp-ink2)',
          ink3: 'var(--fp-ink3)',
          line: 'var(--fp-line)',
          line2: 'var(--fp-line2)',
          window: 'var(--fp-window)',
          'window-2': 'var(--fp-window-2)',
          'window-line': 'var(--fp-window-line)',
          'window-ink': 'var(--fp-window-ink)',
          'window-ink2': 'var(--fp-window-ink2)',
          'window-ink3': 'var(--fp-window-ink3)',
        },
        tone: {
          1: 'var(--tone-1)',
          2: 'var(--tone-2)',
          3: 'var(--tone-3)',
          4: 'var(--tone-4)',
          5: 'var(--tone-5)',
          6: 'var(--tone-6)',
        },
        brandSecondary: '#FFF4D8',
        surface: '#F9F9F9',
      },
      borderRadius: {
        ui: '8px',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            a: {
              // Deep orange on white, brand orange on black (css/tailwind.css).
              color: 'var(--px-orange)',
              '&:hover': {
                color: 'var(--fp-ink)',
              },
              code: { color: theme('colors.primary.400') },
            },
            'h1,h2': {
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h3: {
              fontWeight: '600',
            },
            code: {
              color: theme('colors.indigo.500'),
            },
          },
        },
        invert: {
          css: {
            a: {
              color: theme('colors.primary.500'),
              '&:hover': {
                color: `${theme('colors.primary.400')}`,
              },
              code: { color: theme('colors.primary.400') },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.gray.100'),
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
}
