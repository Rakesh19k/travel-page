import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Destinations', href: '#destinations' },
  { name: 'Ride Details', href: '#ride-details' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

export default function Header({ showBackButton = false, onBackClick }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-4 pointer-events-none">
      <div className="mx-auto w-full max-w-5xl pointer-events-auto">
        <nav
          className="relative flex items-center justify-between h-14 md:h-[4.25rem] pl-3 pr-2 md:pl-5 md:pr-3 rounded-full border overflow-hidden transition-all duration-500"
          style={{
            background: isScrolled
              ? 'linear-gradient(180deg, color-mix(in srgb, white 22%, transparent) 0%, color-mix(in srgb, var(--bg-primary) 42%, transparent) 100%)'
              : 'linear-gradient(180deg, color-mix(in srgb, white 16%, transparent) 0%, color-mix(in srgb, var(--bg-primary) 28%, transparent) 100%)',
            backdropFilter: 'blur(22px) saturate(180%)',
            WebkitBackdropFilter: 'blur(22px) saturate(180%)',
            borderColor: 'color-mix(in srgb, white 32%, transparent)',
            boxShadow: isScrolled
              ? 'inset 0 1px 0 color-mix(in srgb, white 55%, transparent), inset 0 -1px 0 color-mix(in srgb, white 8%, transparent), 0 16px 40px rgba(0,0,0,0.22)'
              : 'inset 0 1px 0 color-mix(in srgb, white 50%, transparent), inset 0 -1px 0 color-mix(in srgb, white 8%, transparent), 0 10px 28px rgba(0,0,0,0.14)',
          }}
        >
          <span
            className="pointer-events-none absolute inset-x-8 top-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, color-mix(in srgb, white 70%, transparent), transparent)' }}
          />

          <a href="#home" className="relative z-10  flex items-center gap-2 group shrink-0">
            <svg
              className="w-8 h-8 md:w-9 md:h-9 mb-4 text-[var(--accent)] group-hover:text-[var(--accent-light)] transition-colors duration-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="5.5" cy="17.5" r="3.5" />
              <circle cx="18.5" cy="17.5" r="3.5" />
              <path d="M9 17.5h6M15 17.5l2-4h3l1.5 4" />
              <path d="M9 17.5l2-4h4l1.5 4" />
              <path d="M5.5 17.5l1.5-4h4" />
            </svg>
            <span className="font-display text-xl md:text-2xl tracking-wider text-[var(--text-primary)]">
              Hunter<span className="text-[var(--accent)]">350</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {showBackButton && onBackClick && (
              <button
                onClick={onBackClick}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-white/10 transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back
              </button>
            )}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-white/10 transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <ThemeToggle />
          </div>

          <div className="flex md:hidden items-center gap-1">
            {showBackButton && onBackClick && (
              <button
                onClick={onBackClick}
                className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                aria-label="Go back"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
            )}
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <div
            className="md:hidden mt-2 px-5 py-4 space-y-3 rounded-3xl border"
            style={{
              background: 'color-mix(in srgb, var(--bg-primary) 55%, transparent)',
              backdropFilter: 'blur(22px) saturate(180%)',
              WebkitBackdropFilter: 'blur(22px) saturate(180%)',
              borderColor: 'color-mix(in srgb, white 28%, transparent)',
              boxShadow: 'inset 0 1px 0 color-mix(in srgb, white 40%, transparent), 0 12px 30px rgba(0,0,0,0.18)',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
