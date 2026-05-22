/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink:       '#1A1816',
        'dark-ash':'#4A4540',
        ash:       '#6B6560',
        chalk:     '#E8E8E6',   // cooler chalk — card borders, dividers, inputs
        cream:     '#F8F8F8',   // portal page ground (neutral gray canvas)
        sidebar:   '#FFFFFF',   // candidate/client sidebar — white card

        // Verde — forward progress, active states
        verde:          '#437A6C',
        'verde-lt':     'rgba(67, 122, 108, 0.13)',
        'verde-border': 'rgba(67, 122, 108, 0.35)',

        // Amber — attention needed, action required
        amber:          '#B8862E',
        'amber-lt':     'rgba(184, 134, 46, 0.12)',
        'amber-border': 'rgba(184, 134, 46, 0.35)',

        // Sky — featured content, distinction
        'sky-deep':   '#7BA3BE',
        'sky-mid':    '#8BAFC5',
        'sky-light':  '#B8D4E3',
        'sky-lt':     'rgba(123, 163, 190, 0.12)',
        'sky-border': 'rgba(123, 163, 190, 0.35)',
        'sky-text':   '#5A8DA8',

        // Semantic
        green:      '#2E7D3E',
        'green-lt': 'rgba(46, 125, 62, 0.12)',
        red:        '#C04A3A',

        // Retired — kept as aliases to avoid immediate breakage; remove after migration
        clay:      '#C4694F',
        'clay-lt': 'rgba(196, 105, 79, 0.18)',
      },
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
      },
      borderRadius: {
        sm:   '6px',
        md:   '10px',
        xl:   '14px',
        pill: '100px',
      },
      boxShadow: {
        card:    '0 1px 3px rgba(26,24,22,0.05), 0 1px 2px rgba(26,24,22,0.03)',
        raise:   '0 4px 12px rgba(26,24,22,0.10)',
        pop:     '0 8px 24px rgba(26,24,22,0.14)',
        sidebar: '1px 0 4px rgba(26,24,22,0.04)',
      },
      transitionTimingFunction: {
        portal: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
      transitionDuration: {
        quick: '120ms',
        base:  '180ms',
        enter: '260ms',
      },
    },
  },
  plugins: [],
}
