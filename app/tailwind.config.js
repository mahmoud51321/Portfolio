/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    // The design was drawn desktop-first: every breakpoint is a max-width
    // override, so the screens below replace Tailwind's mobile-first defaults.
    // `w800:flex-col` therefore means "flex-col at 800px and below".
    screens: {
      w1050: { max: '1050px' },
      w900: { max: '900px' },
      w800: { max: '800px' },
      w700: { max: '700px' },
      w600: { max: '600px' },
      w520: { max: '520px' },
      w430: { max: '430px' },
    },
    extend: {
      // Every colour is a CSS variable, so the dark theme is one class on <html>.
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        surface2: 'var(--surface-2)',
        ink: 'var(--text)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        accent: 'var(--accent)',
        accent2: 'var(--accent-2)',
        accentDark: 'var(--accent-dark)',
        accentSoft: 'var(--accent-soft)',
      },
      borderColor: {
        DEFAULT: 'var(--line)',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Arial', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        lucida: ['"Lucida Sans"', '"Lucida Grande"', 'Geneva', 'Verdana', 'sans-serif'],
      },
      boxShadow: {
        soft: 'var(--shadow)',
      },
      keyframes: {
        float: {
          '50%': { transform: 'translateY(-10px)' },
        },
        blink: {
          '50%': { opacity: '0' },
        },
        scrollLine: {
          '50%': { transform: 'scaleY(0.5)', transformOrigin: 'top', opacity: '0.3' },
        },
        glowSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        blink: 'blink 0.8s infinite',
        scrollLine: 'scrollLine 1.7s infinite',
        glowSpin: 'rotate-glow 4s linear infinite',
        fadeUp: 'fadeUp 0.35s ease-out',
      },
    },
  },
  plugins: [],
}
