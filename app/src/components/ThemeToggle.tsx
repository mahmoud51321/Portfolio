import type { Theme } from '../hooks/useTheme'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle theme"
      className="grid size-[42px] place-items-center rounded-full border border-line bg-surface text-[20px] text-ink"
    >
      <span>{theme === 'dark' ? '☾' : '☼'}</span>
    </button>
  )
}
