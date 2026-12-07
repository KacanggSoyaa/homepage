// main.jsx — application entry point.
// This file boots the React application: it grabs the #root <div> from
// index.html, attaches the React root, and renders the app wrapped in
// the two top-level providers (StrictMode + BrowserRouter).

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Provides client-side routing
import App from './App.jsx'
import './index.css' // Global styles + Tailwind (v4 CSS-first config)

// Page section components that render on the main "/" route.
// Each section has an `id` (used for anchor scrolling) and a `Component`.
// To add a new section to the main page, import it here and add an entry to
// the `sections` array below.
import Home from './features/home/Home.jsx'
import FeaturedWork from './features/portfolio/FeaturedWork.jsx'
import FeaturedWebsite from './features/portfolio/FeaturedWebsite.jsx'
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

// Mount the React app into the #root element in index.html.
//   - StrictMode enables extra development warnings and helps catch bugs.
//   - BrowserRouter enables client-side routing (URL changes without reload).
//   - The `sections` array is passed into <App> so it knows what to render on "/".
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/">
      <App sections={sections} />
    </BrowserRouter>
  </React.StrictMode>,
)
