// Navbar.jsx — sticky top navigation bar.
// Shows the brand logo, primary page links, and a separate contact CTA.
// Fully responsive: a horizontal desktop menu (≥640px) and, on smaller
// screens, a hamburger icon that opens a collapsible dropdown menu.

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MUSIC_ENABLED } from '../features/music/visibility.js'

const pageLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Project' },
  { to: '/music', label: 'Music' },
].filter((link) => MUSIC_ENABLED || link.to !== '/music')
export default function Navbar() {
  // Tracks whether the mobile dropdown menu is open.
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const linksRef = useRef(null)
  const pillRef = useRef(null)
  const progressRef = useRef(null)

  // Slide the active pill under the current route's link.
  useLayoutEffect(() => {
    const movePill = () => {
      const list = linksRef.current
      const pill = pillRef.current
      if (!list || !pill) return
      const active = list.querySelector('a[aria-current="page"]')
      // Hidden on mobile, so there is nothing to measure until sm+.
      if (!active || !active.offsetWidth) return
      pill.style.width = `${active.offsetWidth}px`
      pill.style.transform = `translate3d(${active.offsetLeft}px, -50%, 0)`
    }

    movePill()
    window.addEventListener('resize', movePill)
    document.fonts?.ready?.then(movePill)
    return () => window.removeEventListener('resize', movePill)
  }, [location.pathname])

  useEffect(() => {
    let frame = 0
    const updateScrollState = () => {
      frame = 0
      setIsScrolled(window.scrollY > 250)
      const bar = progressRef.current
      if (bar) {
        const range = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1,
        )
        const progress = Math.min(Math.max(window.scrollY / range, 0), 1)
        bar.style.transform = `scaleX(${progress})`
      }
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState)
    }

    updateScrollState()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [location.pathname])

  return (
    // Borderless navigation; only the centered links gain a glass surface on scroll.
    <header className="sticky top-0 z-50 bg-transparent">
      {/* Brand, centered page links, and separate Contact/menu controls. */}
      <nav className="container-page relative flex h-20 items-center justify-between">
        {/* Brand logo — links back to home */}
        <NavLink to="/" viewTransition className="group font-sans text-[18px] font-semibold tracking-tight text-ink-900 dark:text-paper-50">
          Danis Nazri
        </NavLink>

        {/* Center navigation: Home, About, and Project.
            Hidden on mobile (shown from sm breakpoint up). */}
        <ul
          ref={linksRef}
          className={`navbar-links isolate hidden min-h-12 items-center gap-2 rounded-full border border-transparent bg-transparent px-2 py-1.5 font-sans text-[18px] shadow-none backdrop-blur-none sm:absolute sm:left-1/2 sm:top-1/2 sm:flex sm:-translate-x-1/2 sm:-translate-y-1/2 ${
            isScrolled
              ? 'border-ink-900/10 bg-paper-50/75 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-paper-50/10 dark:bg-space-900/70 dark:shadow-[0_8px_32px_rgba(0,0,0,0.24)]'
              : ''
          }`}
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1/2 -z-10 h-[calc(100%-0.75rem)] rounded-full bg-ink-900/5 transition-[width,transform] duration-300 ease-out motion-reduce:transition-none dark:bg-paper-50/5"
            style={{ width: 0, transform: 'translate3d(0, -50%, 0)' }}
          />
          {/* Page links — route-based navigation with an active state */}
          {pageLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                viewTransition
                className={({ isActive }) =>
                  `px-6 py-2 rounded-full transition-colors ${
                    isActive
                      ? 'text-blue dark:text-glow-blue'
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

      {/* Thin scroll progress line under the nav. */}
      <span
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 h-[2px] origin-left bg-gradient-to-r from-blue via-cyan to-blue"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Mobile dropdown menu: a stacked list of the primary page links.
          Shown only on mobile (below sm) and only when the hamburger is open.
          The list gets its own frosted panel so it reads as a menu instead of
          blending into the page behind it. */}
      <div
        className={`sm:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="mx-4 mb-3 flex flex-col gap-1 rounded-2xl border border-ink-900/10 bg-paper-50/90 p-2 font-sans text-[15px] shadow-[0_16px_40px_rgba(0,0,0,0.14)] backdrop-blur-xl dark:border-paper-50/10 dark:bg-space-900/90 dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
          {/* Page links — route-based navigation, also closes the dropdown */}
          {pageLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                viewTransition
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
