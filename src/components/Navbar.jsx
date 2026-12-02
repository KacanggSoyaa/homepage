// Navbar.jsx — sticky top navigation bar.
// Shows the brand logo, section links + About link, and a theme toggle.
// Fully responsive: a horizontal desktop menu (≥640px) and, on smaller
// screens, a hamburger icon that opens a collapsible dropdown menu.

import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { SunIcon, MoonIcon } from './Icons.jsx'

// Navigation links for sections on the main page.
// These are React Router links pointing at /#section rather than plain <a>
// anchors. A plain anchor makes the browser reload the document, which tears
// down the whole React tree and stops any playing music; a Link navigates
// client-side and App.jsx's location effect does the smooth-scroll instead.
const sectionLinks = [
  { to: '/#projects', label: 'Projects' },
  // Will update later { to: '/#certificates', label: 'certificates' },
  // Will update later { to: '/#achievements', label: 'achievements' },
  { to: '/#contact', label: 'Contact' },
]

// Standalone pages that have their own route, rendered after the section links.
// These use React Router NavLink so they get real client-side navigation and an
// active state while you are on the page.
const pageLinks = [
  { to: '/music', label: 'Music' },
  { to: '/about', label: 'About' },
]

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
      {/* Main nav bar: brand logo on the left, links in the center, theme toggle + hamburger on the right */}
      <nav className="container-page relative flex h-20 items-center justify-between">
        {/* Brand logo — links back to home */}
        <NavLink to="/" className="group font-sans text-[18px] font-semibold tracking-tight text-ink-900 dark:text-paper-50">
          Danis Nazri
        </NavLink>

        {/* Desktop navigation: horizontal list of section links + About page link.
            Hidden on mobile (shown from sm breakpoint up). */}
        <ul
          className={`navbar-links hidden min-h-12 items-center gap-2 rounded-full border border-transparent bg-transparent px-2 py-1.5 font-sans text-[18px] shadow-none backdrop-blur-none sm:absolute sm:left-1/2 sm:top-1/2 sm:flex sm:-translate-x-1/2 sm:-translate-y-1/2 ${
            isScrolled
              ? 'border-ink-900/10 bg-paper-50/75 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-paper-50/10 dark:bg-space-900/70 dark:shadow-[0_8px_32px_rgba(0,0,0,0.24)]'
              : ''
          }`}
        >
          {/* Section links — client-side links that scroll to sections on the
              main page. Each gets a subtle pill highlight on hover. */}
          {sectionLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="px-6 py-2 rounded-md transition-colors text-ink-600 dark:text-paper-200/70 hover:text-ink-900 dark:hover:text-paper-50"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {/* Page links — route-based navigation with an active state */}
          {pageLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `px-6 py-2 rounded-md transition-colors ${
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

        {/* Right-side controls: theme toggle (always visible) + hamburger (mobile only) */}
        <div className="flex items-center gap-3">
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

      {/* Mobile dropdown menu: a stacked list of all links + About.
          Shown only on mobile (below sm) and only when the hamburger is open.
          Uses the same frosted styling as the header so it blends in. */}
      <div
        className={`sm:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-4 pb-4 gap-1 font-sans text-[15px]">
          {sectionLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 rounded-md transition-colors text-ink-600 dark:text-paper-200/70 hover:text-ink-900 dark:hover:text-paper-50"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {/* Page links — route-based navigation, also closes the dropdown */}
          {pageLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-md transition-colors ${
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
