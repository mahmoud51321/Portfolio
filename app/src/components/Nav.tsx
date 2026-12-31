import { useEffect, useState } from 'react'
import { navLinks } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import type { Theme } from '../hooks/useTheme'
import ThemeToggle from './ThemeToggle'

const sectionIds = navLinks.map((link) => link.href.replace('#', ''))

type NavProps = {
  theme: Theme
  onToggleTheme: () => void
}

export default function Nav({ theme, onToggleTheme }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection(sectionIds)

  // The header only grows its bottom border once the page has moved.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-[18px] transition-[border-color] duration-300 ease-in-out ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex min-h-[82px] w-[min(1160px,calc(100%_-_48px))] items-center justify-between gap-[30px] w800:w-[min(100%_-_32px,620px)]">
        <a
          href="#home"
          className="flex items-center font-bold tracking-[0.12em]"
          aria-label="Mahmoud Elsayed home"
        >
          <span className="text-[20px]">
            MAHMOUD <span className="text-accent">ELSAYED.</span>
          </span>
        </a>

        <nav
          id="nav"
          className={`flex items-center gap-6 w1050:gap-[15px] w800:absolute w800:left-4 w800:right-4 w800:top-[82px] w800:flex-col w800:items-stretch w800:rounded-[18px] w800:border w800:border-line w800:bg-surface w800:p-5 w800:shadow-soft ${
            menuOpen ? 'w800:flex' : 'w800:hidden'
          }`}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '')

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`relative py-2 text-[13px] transition-colors duration-[250ms] w1050:text-[11px] w800:px-1 w800:py-[11px] ${
                  isActive
                    ? 'text-ink after:absolute after:-bottom-[3px] after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-accent w800:after:hidden'
                    : 'text-muted'
                } hover:text-ink`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-[10px]">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="hidden size-[42px] place-items-center rounded-xl border border-line bg-surface text-ink w800:grid"
          >
            <span className="block h-[1.5px] w-[17px] bg-current" />
            <span className="block h-[1.5px] w-[17px] bg-current" />
            <span className="block h-[1.5px] w-[17px] bg-current" />
          </button>
        </div>
      </div>
    </header>
  )
}
