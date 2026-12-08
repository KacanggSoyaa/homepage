// App.jsx — root layout component.
// Renders the site chrome (Navbar + Footer) around the routed page content.
// It owns the dark/light theme state and smooth-scroll behavior for anchors.

import { useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import ParticleField from './components/ParticleField.jsx'
import PlayerDock from './features/player/PlayerDock.jsx'
import { PlayerProvider } from './features/player/PlayerContext.jsx'
import { MUSIC_ENABLED } from './features/music/visibility.js'
import About from './features/about/About.jsx'
import Music from './features/music/Music.jsx'
import Projects from './features/portfolio/Projects.jsx'
import ProjectDetail from './features/portfolio/ProjectDetail.jsx'

// Playlist paths share a page so changing playlists preserves the scroll
// position. Project detail routes are separate pages and should start at top.
const pageOf = (pathname) =>
  pathname === '/music' || pathname.startsWith('/music/')
    ? 'music'
    : pathname

const createBackgroundStars = () => {
  let seed = 731
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 0x100000000
  }

  return Array.from({ length: 50 }, (_, index) => ({
    id: index,
    left: `${(random() * 100).toFixed(2)}%`,
    size: `${(1 + random() * 2.5).toFixed(2)}px`,
    duration: `${(12 + random() * 18).toFixed(2)}s`,
    delay: `-${(random() * 30).toFixed(2)}s`,
    drift: `${((random() - 0.5) * 36).toFixed(2)}px`,
    opacity: (0.25 + random() * 0.45).toFixed(2),
    color: random() > 0.72 ? '82, 211, 229' : '220, 232, 255',
  }))
}

const backgroundStars = createBackgroundStars()

// App is the root component. It receives the `sections` array from main.jsx
// and renders them on the "/" route. About stays on its own "/about" route.
export default function App({ sections }) {
  const location = useLocation()
  const navigationType = useNavigationType()
  // ------------------------------------------------------------
  // Theme state: reads from localStorage on first render, defaults to "dark".
  // The value is either "dark" or "light" and is synced to the <html> class
  // so Tailwind's dark-mode variant (`dark:`) knows which theme is active.
  // ------------------------------------------------------------
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved || 'dark'
  })
  const starFieldRef = useRef(null)

  // Whenever the theme changes, add/remove the "dark" class on <html>
  // and persist the choice to localStorage so it survives page reloads.
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const starField = starFieldRef.current
    if (!starField) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0

    const updateBackgroundPosition = () => {
      if (frameId) return

      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        const scrollRange = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1,
        )
        const progress = motionPreference.matches
          ? 0
          : Math.min(Math.max(window.scrollY / scrollRange, 0), 1)

        starField.style.setProperty('--star-shift-far', `${-progress * 36}px`)
        starField.style.setProperty('--star-shift-near', `${-progress * 88}px`)
        starField.style.setProperty('--glow-shift-x', `${progress * 120}px`)
        starField.style.setProperty('--glow-shift-y', `${-progress * 160}px`)
      })
    }

    window.addEventListener('scroll', updateBackgroundPosition, { passive: true })
    window.addEventListener('resize', updateBackgroundPosition)
    motionPreference.addEventListener('change', updateBackgroundPosition)
    updateBackgroundPosition()

    return () => {
      window.removeEventListener('scroll', updateBackgroundPosition)
      window.removeEventListener('resize', updateBackgroundPosition)
      motionPreference.removeEventListener('change', updateBackgroundPosition)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  // Remember where the reader was on each page, so returning to it — browser
  // Back, or the detail page's own "All projects" link — lands where they left
  // off instead of at the top.
  const pageScroll = useRef(new Map())
  useEffect(() => {
    const page = pageOf(location.pathname)
    const remember = () => pageScroll.current.set(page, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => window.removeEventListener('scroll', remember)
  }, [location.pathname])

  // On navigation: if the URL contains a hash (e.g. /#projects), smooth-scroll
  // to that element once the page has rendered. Without a hash, scroll back to
  // top — but only when a different page of the site was opened.
  //
  // Comparing paths is not enough to tell that, because a path can change while
  // the page on screen does not: /music/mood and /music/galau render the same
  // Music component with a different tracklist, and both are paths that differ
  // from each other. Sending those to the top threw the reader back to the
  // heading on every playlist switch, which is worst exactly where it matters —
  // the picker that performs that navigation sits well down the page, so it took
  // the scroll position with it.
  const previousPath = useRef(location.pathname)
  useEffect(() => {
    const path = location.pathname
    const page = pageOf(path)
    const fromPath = previousPath.current
    const pageChanged = pageOf(fromPath) !== page
    previousPath.current = path

    // A hash is always a request to land on an element, including on the page
    // already open — that is what an in-page anchor link is.
    const hash = window.location.hash
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
      return
    }

    // Back/Forward, or the detail page's "All projects" link, should return the
    // reader to where they were on the projects index.
    const returningToProjects =
      page === '/projects' && fromPath.startsWith('/projects/')
    if (navigationType === 'POP' || returningToProjects) {
      const saved = pageScroll.current.get(page)
      if (saved !== undefined) {
        window.scrollTo({ top: saved })
        return
      }
    }

    if (!pageChanged) return
    window.scrollTo({ top: 0 })
  }, [location, navigationType])

  // Flip between dark and light themes (used by the navbar toggle).
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    // PlayerProvider owns the single audio element for the whole app. It wraps
    // everything so a track survives navigation between routes.
    <PlayerProvider>
      {/* Keep the footer at the bottom on short pages. */}
      <div className="min-h-screen flex flex-col relative overflow-x-clip">
        <div aria-hidden="true" className="star-field" ref={starFieldRef}>
          <span className="star-field__glow" />
          {backgroundStars.map((star) => (
            <span
              key={star.id}
              className="star-field__star"
              style={{
                left: star.left,
                width: star.size,
                height: star.size,
                animationDuration: star.duration,
                animationDelay: star.delay,
                '--star-drift-x': star.drift,
                '--star-opacity': star.opacity,
                '--star-color': star.color,
              }}
            />
          ))}
          {/* About carries its own Perak dot field as a backdrop, so the
              site-wide galaxy stays off that route to avoid stacking two
              particle systems in the same viewport. */}
          <ParticleField
            active={theme === 'dark' && location.pathname !== '/about'}
          />
          <span className="star-field__layer star-field__layer--far" />
          <span className="star-field__layer star-field__layer--near" />
        </div>

        {/* Sticky navigation bar shown at the top of every page */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* Main content area expands to push the footer down on short pages. */}
        <main className="flex-1 relative z-10">
          <Routes>
            {/* Home route: renders all sections from the `sections` array
                stacked vertically, with a horizontal divider between them. */}
            <Route
              path="/"
              element={
                <>
                  {sections.map(({ id, Component }, i) => (
                    <div key={id}>
                      <Component />
                      {/* Add a divider between sections, but not after the last one */}
                      {i < sections.length - 1 && (
                        <hr className="border-ink-200/15 dark:border-paper-50/10 mx-6 sm:mx-10" />
                      )}
                    </div>
                  ))}
                </>
              }
            />
            {/* About page lives on its own route, separate from the main scroll */}
            <Route path="/about" element={<About />} />
            {/* Projects live on their own index and detail routes. */}
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            {/* Music page: the self-hosted player + tracklist on its own route.
                The optional :id picks the playlist — /music opens the one that
                was loaded last, /music/mood opens Mood. Both render the same
                page, which reads the id and asks the player to switch. Hidden
                entirely while MUSIC_ENABLED is false. */}
            {MUSIC_ENABLED && <Route path="/music" element={<Music />} />}
            {MUSIC_ENABLED && <Route path="/music/:id" element={<Music />} />}
          </Routes>
        </main>

        {/* Site-wide footer with social links */}
        <Footer />

        {/* Persistent bottom transport bar. Mounted once here (not inside the
            Routes) so it is present on every page, and it renders its own
            in-flow spacer so the fixed bar never covers the footer. Hidden
            with the rest of the music feature. */}
        {MUSIC_ENABLED && <PlayerDock />}
      </div>
      <CustomCursor />
    </PlayerProvider>
  )
}
