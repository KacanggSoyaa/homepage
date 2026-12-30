// FeaturedWebsite.jsx — homepage preview of the automate-procurement project.
// Mirrors FeaturedWork.jsx but shows a browser window instead of a phone.

import { Link } from 'react-router-dom'
import { projects } from '../../data/projects.js'
import useSceneEnter from './useSceneEnter.js'

const featuredProject = projects.find(
  (project) => project.slug === 'automate-procurement',
)

if (!featuredProject) {
  throw new Error(
    'Featured project "automate-procurement" is missing from project data.',
  )
}

export default function FeaturedWebsite() {
  const sceneRef = useSceneEnter()

  return (
    <section
      ref={sceneRef}
      id="featured-website"
      className="container-page relative z-10 py-20 sm:py-28"
    >
      <div className="featured-work__layout featured-work__layout--reverse">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
            Featured project <span className="px-2 text-ink-600/50 dark:text-paper-50/30">/</span>
            {featuredProject.category}
          </p>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            {featuredProject.title}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-700 dark:text-paper-200/70 sm:text-lg">
            {featuredProject.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {featuredProject.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-ink-200/25 px-3 py-1.5 font-mono text-xs text-ink-700 dark:border-paper-50/15 dark:text-paper-200/75"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to={`/projects/${featuredProject.slug}`}
              viewTransition
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 transition-colors hover:text-blue dark:text-paper-50 dark:hover:text-cyan"
            >
              Explore project <span aria-hidden="true">↗</span>
            </Link>
            <Link
              to="/projects"
              viewTransition
              className="text-sm text-ink-600 underline decoration-ink-600/30 underline-offset-4 transition-colors hover:text-blue dark:text-paper-200/60 dark:decoration-paper-50/30 dark:hover:text-cyan"
            >
              View all projects
            </Link>
          </div>
        </div>

        <div className="featured-work__scene">
          <div className="featured-work__orb" aria-hidden="true">
            <span className="featured-work__orb-node featured-work__orb-node--one" />
            <span className="featured-work__orb-node featured-work__orb-node--two" />
            <span className="featured-work__orb-node featured-work__orb-node--three" />
          </div>
          <div className="featured-work__badge featured-work__badge--site" aria-hidden="true">
            <span />
            Automates workflow
          </div>
          <div className="featured-work__badge featured-work__badge--stack" aria-hidden="true">
            <span />
            Python + TypeScript
          </div>
          <div className="featured-browser__layer featured-browser__layer--back" aria-hidden="true" />
          <div className="featured-browser__layer featured-browser__layer--middle" aria-hidden="true" />
          <div
            className="featured-browser"
            role="img"
            aria-label="Illustrative placeholder preview of the automate-procurement tool."
          >
            <div className="featured-browser__chrome">
              <span className="featured-browser__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="featured-browser__url">automate-procurement.app</span>
              <span className="featured-browser__menu" />
            </div>
            <div className="featured-browser__screen">
              <div className="featured-browser__nav">
                <span className="featured-browser__logo">AP</span>
                <span className="featured-browser__links">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="featured-browser__nav-cta" />
              </div>
              <div className="featured-browser__hero">
                <div className="featured-browser__copy">
                  <span className="featured-browser__eyebrow">Automate Procurement</span>
                  <strong>
                    Smarter procurement, <em>simpler workflows.</em>
                  </strong>
                  <span className="featured-browser__lines">
                    <i />
                    <i />
                  </span>
                  <span className="featured-browser__cta" />
                </div>
                <div className="featured-browser__panel">
                  <span className="featured-browser__panel-art" />
                  <span className="featured-browser__panel-lines">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </div>
              <div className="featured-browser__stats">
                <div>
                  <span className="featured-browser__stat-icon" />
                  <i />
                </div>
                <div>
                  <span className="featured-browser__stat-icon" />
                  <i />
                </div>
                <div>
                  <span className="featured-browser__stat-icon" />
                  <i />
                </div>
              </div>
            </div>
          </div>
          <p className="featured-work__note">Illustrative preview · replace with site screenshot</p>
        </div>
      </div>
    </section>
  )
}
