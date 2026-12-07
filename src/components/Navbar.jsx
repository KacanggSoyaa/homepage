// Navbar.jsx — sticky top navigation bar.
// Shows the brand logo, primary page links, a separate contact CTA, and theme toggle.
// Fully responsive: a horizontal desktop menu (≥640px) and, on smaller
// screens, a hamburger icon that opens a collapsible dropdown menu.

import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { SunIcon, MoonIcon } from './Icons.jsx'
import { MUSIC_ENABLED } from '../features/music/visibility.js'

const pageLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Project' },
  { to: '/music', label: 'Music' },
].filter((link) => MUSIC_ENABLED || link.to !== '/music')
export default function Navbar({ theme, toggleTheme }) {
  // Tracks whether the mobile dropdown menu is open.
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 250)

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  return (
    // Borderless navigation; only the centered links gain a glass surface on scroll.
    <header className="sticky top-0 z-50 bg-transparent">
      {/* Brand, centered page links, and separate Contact/theme/menu controls. */}
      <nav className="container-page relative flex h-20 items-center justify-between">
        {/* Brand logo — links back to home */}
        <NavLink to="/" className="group font-sans text-[18px] font-semibold tracking-tight text-ink-900 dark:text-paper-50">
          Danis Nazri
        </NavLink>

        {/* Center navigation: Home, About, and Project.
            Hidden on mobile (shown from sm breakpoint up). */}
        <ul
          className={`navbar-links hidden min-h-12 items-center gap-2 rounded-full border border-transparent bg-transparent px-2 py-1.5 font-sans text-[18px] shadow-none backdrop-blur-none sm:absolute sm:left-1/2 sm:top-1/2 sm:flex sm:-translate-x-1/2 sm:-translate-y-1/2 ${
            isScrolled
              ? 'border-ink-900/10 bg-paper-50/75 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-paper-50/10 dark:bg-space-900/70 dark:shadow-[0_8px_32px_rgba(0,0,0,0.24)]'
              : ''
          }`}
        >
          {/* Page links — route-based navigation with an active state */}
          {pageLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-6 py-2 rounded-full transition-colors ${
                    isActive
                      ? 'text-blue dark:text-glow-blue bg-ink-900/5 dark:bg-paper-50/5'
                      : 'text-ink-600 dark:text-paper-200/70 hover:text-ink-900 dark:hover:text-paper-50 hover:bg-ink-900/5 dark:hover:bg-paper-50/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Contact stays separate from the page links, like the reference. */}
        <div className="flex items-center gap-3">
          <Link
            to="/#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-1 font-sans text-sm font-medium text-ink-800 underline decoration-ink-900/35 underline-offset-4 transition-colors hover:text-blue hover:decoration-cyan dark:text-paper-50 dark:decoration-paper-50/40 dark:hover:text-cyan"
          >
            Contact
            <span aria-hidden="true" className="text-base leading-none">↗</span>
          </Link>

          {/* Theme toggle button: shows sun icon in dark mode, moon icon in light mode */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-9 h-9 flex items-center justify-center rounded-md border border-ink-200/20 dark:border-paper-50/10 text-ink-700 dark:text-paper-200 hover:border-blue/60 hover:text-blue transition-colors"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Hamburger button — only visible on mobile (below sm). Toggles the
              dropdown menu. The three bars animate into an "X" when open. */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="sm:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-md border border-ink-200/20 dark:border-paper-50/10 text-ink-700 dark:text-paper-200 hover:border-blue/60 transition-colors"
          >
            <span
              className={`w-5 h-0.5 rounded-full bg-current transition-all ${
                menuOpen ? 'translate-y-1.5 rotate-45' : ''
              }`}
            />
            <span
              className={`w-5 h-0.5 rounded-full bg-current transition-all ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-5 h-0.5 rounded-full bg-current transition-all ${
                menuOpen ? '-translate-y-1.5 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu: a stacked list of the primary page links.
          Shown only on mobile (below sm) and only when the hamburger is open.
          Uses the same frosted styling as the header so it blends in. */}
      <div
        className={`sm:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-4 pb-4 gap-1 font-sans text-[15px]">
          {/* Page links — route-based navigation, also closes the dropdown */}
          {pageLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-full transition-colors ${
                    isActive
                      ? 'text-blue dark:text-glow-blue bg-ink-900/5 dark:bg-paper-50/5'
                      : 'text-ink-600 dark:text-paper-200/70 hover:text-ink-900 dark:hover:text-paper-50 hover:bg-ink-900/5 dark:hover:bg-paper-50/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
