/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg': 'rgb(var(--c-bg) / <alpha-value>)',
        'surface': 'rgb(var(--c-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--c-surface-2) / <alpha-value>)',
        'surface-3': 'rgb(var(--c-surface-3) / <alpha-value>)',
        'line': 'rgb(var(--c-line) / <alpha-value>)',
        'line-2': 'rgb(var(--c-line-2) / <alpha-value>)',
        'fg': 'rgb(var(--c-fg) / <alpha-value>)',
        'fg-muted': 'rgb(var(--c-fg-muted) / <alpha-value>)',
        'fg-subtle': 'rgb(var(--c-fg-subtle) / <alpha-value>)',
        'forest': 'rgb(var(--c-forest) / <alpha-value>)',
        'forest-2': 'rgb(var(--c-forest-2) / <alpha-value>)',
        'forest-3': 'rgb(var(--c-forest-3) / <alpha-value>)',
        'lime': 'rgb(var(--c-lime) / <alpha-value>)',
        'lime-2': 'rgb(var(--c-lime-2) / <alpha-value>)',
        'mint': 'rgb(var(--c-mint) / <alpha-value>)',
        'amber': 'rgb(var(--c-amber) / <alpha-value>)',
        'amber-soft': 'rgb(var(--c-amber-soft) / <alpha-value>)',
        'rose': 'rgb(var(--c-rose) / <alpha-value>)',
        'rose-soft': 'rgb(var(--c-rose-soft) / <alpha-value>)',
        'sky': 'rgb(var(--c-sky) / <alpha-value>)',
        'sky-soft': 'rgb(var(--c-sky-soft) / <alpha-value>)',
        'ink': 'rgb(var(--c-ink) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
