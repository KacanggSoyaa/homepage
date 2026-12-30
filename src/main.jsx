// main.jsx — application entry point.
// This file boots the React application: it grabs the #root <div> from
// index.html, configures the routes, and renders the app inside StrictMode
// and the data router.

import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import './index.css' // Global styles + Tailwind (v4 CSS-first config)

// Page section components that render on the main "/" route.
// Each section has an `id` (used for anchor scrolling) and a `Component`.
// To add a new section to the main page, import it here and add an entry to
// the `sections` array below.
import Home from './features/home/Home.jsx'
import About from './features/about/About.jsx'
import FeaturedWork from './features/portfolio/FeaturedWork.jsx'
import FeaturedWebsite from './features/portfolio/FeaturedWebsite.jsx'
import Projects from './features/portfolio/Projects.jsx'
import ProjectDetail from './features/portfolio/ProjectDetail.jsx'
import Music from './features/music/Music.jsx'
import MusicTeaser from './features/music/MusicTeaser.jsx'
import { MUSIC_ENABLED } from './features/music/visibility.js'
import Certificates from './features/credentials/Certificates.jsx'
import Achievements from './features/credentials/Achievements.jsx'
import Contact from './features/contact/Contact.jsx'

// Registry of sections rendered on the home page.
// Order here determines the order they appear when scrolling down the page.
// Note: Projects and the full Music player have their own routes (see App.jsx).
// Music also appears here as a teaser section that links into /music.
const sections = [
  { id: 'home', Component: Home },
  { id: 'featured-work', Component: FeaturedWork },
  { id: 'featured-website', Component: FeaturedWebsite },
  ...(MUSIC_ENABLED ? [{ id: 'music', Component: MusicTeaser }] : []),
  // Will update Later { id: 'certificates', Component: Certificates },
  // Will update Later { id: 'achievements', Component: Achievements },
  { id: 'contact', Component: Contact },
]

// Routes live directly in the data router so every page can use Link's
// `viewTransition` support.
const homeElement = sections.map(({ id, Component }, i) => (
  <div key={id}>
    <Component />
    {/* Add a divider between sections, but not after the last one */}
    {i < sections.length - 1 && (
      <hr className="border-ink-200/15 dark:border-paper-50/10 mx-6 sm:mx-10" />
    )}
  </div>
))

const router = createBrowserRouter(
  [
    {
      element: <App />,
      children: [
        { path: '/', element: homeElement },
        { path: '/about', element: <About /> },
        { path: '/projects', element: <Projects /> },
        { path: '/projects/:slug', element: <ProjectDetail /> },
        // Music page: the self-hosted player + tracklist on its own route.
        // The optional :id picks the playlist — /music opens the one that
        // was loaded last, /music/mood opens Mood. Both render the same
        // Music component; changing the id switches the tracklist in place
        // rather than starting from the heading. Hidden entirely while
        // MUSIC_ENABLED is false.
        ...(MUSIC_ENABLED
          ? [
              { path: '/music', element: <Music /> },
              { path: '/music/:id', element: <Music /> },
            ]
          : []),
        { path: '*', element: null },
      ],
    },
  ],
  { basename: '/' },
)

// Mount the React app into the #root element in index.html.
//   - StrictMode enables extra development warnings and helps catch bugs.
//   - RouterProvider enables client-side routing and view transitions.
//   - `sections` is rendered as the "/" route's page content.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
