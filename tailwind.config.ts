import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        lme: {
          ocean:         '#3E9DC7',
          'ocean-light': '#78C4E0',
          'ocean-dark':  '#2A7DA8',
          'ocean-pale':  '#E8F6FC',
          'ocean-mist':  '#C8E9F5',
          teal:          '#4DBFBF',
          'teal-light':  '#96DADA',
          cream:         '#FBF8F2',
          'cream-warm':  '#F5EDDA',
          'cream-mid':   '#EDE4CC',
          yellow:        '#F7E05C',
          'yellow-pale': '#FDF5CC',
          sand:          '#E8D9B5',
          text:          '#1D3545',
          'text-mid':    '#4A6A7A',
          'text-soft':   '#7A9AAA',
          border:        '#C5E4F2',
          'border-warm': '#E0D8C4',
          pink:          '#F5C1D0',
          'pink-pale':   '#FDE8EF',
          coral:         '#F09070',
        },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:    ['var(--font-nunito)',    'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        floatUp:   { '0%,100%': { transform: 'translateY(0)' },    '50%': { transform: 'translateY(-8px)' } },
        bubblePop: { '0%': { transform: 'scale(0)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        waveShift: { '0%': { backgroundPosition: '0% 50%' },        '100%': { backgroundPosition: '100% 50%' } },
        scrollLine:{ '0%': { transform: 'translateY(-100%)' },       '100%': { transform: 'translateY(200%)' } },
      },
      animation: {
        'float':       'floatUp 4s ease-in-out infinite',
        'bubble-in':   'bubblePop 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
        'scroll-line': 'scrollLine 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
