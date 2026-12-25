import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'

export interface NavItem {
  label: string
  href: string
}

export interface HeaderProps {
  /** Display name shown next to the logo slot. */
  title?: string
  /** Optional custom logo element. Leaves a reserved placeholder when omitted. */
  logo?: ReactNode
  /** In-page section navigation links. */
  navItems?: NavItem[]
  /** Currently active section id (with or without leading `#`). */
  activeSection?: string
  /** Target anchor for the keyboard skip link. */
  skipTo?: string
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function Header({
  title = 'Dhyey Ghetia',
  logo,
  navItems = DEFAULT_NAV_ITEMS,
  activeSection,
  skipTo = '#main-content',
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const normalizedActive = activeSection?.replace(/^#/, '')

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  const handleNavLinkClick = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false)
    }
  }

  return (
    <header
      id="top"
      onKeyDown={handleKeyDown}
      className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 text-left backdrop-blur-sm"
    >
      <a
        href={skipTo}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-text)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-3 rounded-md text-[var(--text-h)] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span
            data-testid="logo-slot"
            aria-hidden={logo ? undefined : true}
            className={
              logo
                ? 'inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md'
                : 'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-dashed border-[var(--border)] bg-[var(--code-bg)]'
            }
          >
            {logo ?? null}
          </span>
          <span className="text-lg font-semibold tracking-tight">{title}</span>
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls={navId}
          aria-label={
            isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-h)] transition-colors hover:bg-[var(--code-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:hidden"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            {isMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>

        <nav
          id={navId}
          aria-label="Primary"
          className={
            isMenuOpen
              ? 'block w-full border-t border-[var(--border)] pt-3 md:block md:w-auto md:border-t-0 md:pt-0'
              : 'hidden md:block'
          }
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-0 md:flex-row md:items-center md:gap-2">
            {navItems.map((item) => {
              const isActive =
                normalizedActive !== undefined &&
                normalizedActive === item.href.replace(/^#/, '')

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={handleNavLinkClick}
                    className={
                      isActive
                        ? 'block rounded-md bg-[var(--accent-bg)] px-3 py-2 text-sm font-medium text-[var(--text-h)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]'
                        : 'block rounded-md px-3 py-2 text-sm font-medium text-[var(--text)] no-underline transition-colors hover:bg-[var(--code-bg)] hover:text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]'
                    }
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
