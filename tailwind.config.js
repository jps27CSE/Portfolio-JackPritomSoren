/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        'paper-2': 'var(--paper-2)',
        surface: 'var(--surface)',
        raised: 'var(--surface-raised)',

        ink: 'var(--ink)',
        'ink-2': 'var(--ink-2)',
        'ink-3': 'var(--ink-3)',

        hairline: 'var(--hairline)',
        'hairline-2': 'var(--hairline-2)',

        violet: 'var(--violet)',
        fuchsia: 'var(--fuchsia)',
        flash: 'var(--flash)',
        signal: 'var(--signal)',
        ok: 'var(--ok)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-inter)', 'sans-serif'],
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        editorial: ['var(--font-editorial)', 'Georgia', 'serif'],
      },
      borderRadius: {
        DEFAULT: '2px',
        none: '0px',
      },
      maxWidth: {
        shell: 'var(--shell)',
        prose: '64ch',
      },
      spacing: {
        gutter: 'var(--gutter)',
        rhythm: 'var(--rhythm)',
      },
      transitionTimingFunction: {
        ease: 'var(--ease)',
        'ease-io': 'var(--ease-io)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },
      keyframes: {
        twinkle: {
          '0%,72%,100%': { opacity: '0.45', transform: 'scale(0.85) rotate(0deg)' },
          '84%': { opacity: '1', transform: 'scale(1.3) rotate(45deg)' },
        },
        'drift-y': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        'ping-soft': {
          '0%': { opacity: '0.65', transform: 'scale(1)' },
          '75%,100%': { opacity: '0', transform: 'scale(2.6)' },
        },
      },
      animation: {
        twinkle: 'twinkle 3.4s ease-in-out infinite',
        drift: 'drift-y 5.5s ease-in-out infinite',
        'ping-soft': 'ping-soft 2s cubic-bezier(0,0,0.2,1) infinite',
      },
    },
  },
  plugins: [],
};
