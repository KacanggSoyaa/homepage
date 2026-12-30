// App.jsx — root layout component.
// Renders the site chrome (Navbar + Footer) around the routed page content.
// It owns smooth-scroll behavior for anchors and remembers scroll positions.

import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import ParticleField from './components/ParticleField.jsx'
import PlayerDock from './features/player/PlayerDock.jsx'
import { PlayerProvider } from './features/player/PlayerContext.jsx'
import { MUSIC_ENABLED } from './features/music/visibility.js'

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

// App is the root layout: site chrome around the matched route's page.
export default function App() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const starFieldRef = useRef(null)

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
            active={location.pathname !== '/about'}
            mono={location.pathname.startsWith('/projects')}
            shape={location.pathname.startsWith('/projects') ? 'sphere' : 'galaxy'}
          />
          <span className="star-field__layer star-field__layer--far" />
          <span className="star-field__layer star-field__layer--near" />
        </div>

        {/* Sticky navigation bar shown at the top of every page */}
        <Navbar />

        {/* Main content area expands to push the footer down on short pages. */}
        <main className="flex-1 relative z-10">
          <Outlet />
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
