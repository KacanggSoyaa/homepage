// FeaturedWork.jsx — homepage preview of the Money Tracker project.

import { Link } from 'react-router-dom'
import { projects } from '../../data/projects.js'
import useSceneEnter from './useSceneEnter.js'

const featuredProject = projects.find((project) => project.slug === 'money-tracker')

if (!featuredProject) {
  throw new Error('Featured project "money-tracker" is missing from project data.')
}

const chartBars = [34, 52, 40, 72, 48, 64, 86]

export default function FeaturedWork() {
  const sceneRef = useSceneEnter()

  return (
    <section
      ref={sceneRef}
      id="featured-work"
      className="container-page relative z-10 py-20 sm:py-28"
    >
      <div className="featured-work__layout">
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
          <div className="featured-phone__layer featured-phone__layer--back" aria-hidden="true" />
          <div className="featured-phone__layer featured-phone__layer--middle" aria-hidden="true" />
          <div className="featured-work__badge featured-work__badge--budget" aria-hidden="true">
            <span />
            Monthly budgets
          </div>
          <div className="featured-work__badge featured-work__badge--insights" aria-hidden="true">
            <span />
            Spending insights
          </div>
          <div
            className="featured-phone"
            role="img"
            aria-label="Illustrative placeholder screen for the Money Tracker app."
          >
            <div className="featured-phone__screen">
              <div className="featured-phone__status">
                <span>9:41</span>
                <span aria-hidden="true">● ● ▰</span>
              </div>
              <div className="featured-phone__content">
                <div className="featured-phone__heading">
                  <div>
                    <span className="featured-phone__eyebrow">Good morning</span>
                    <strong>Money Tracker</strong>
                  </div>
                  <span className="featured-phone__avatar" aria-hidden="true">M</span>
                </div>

                <div className="featured-phone__balance">
                  <span>Available balance</span>
                  <strong>RM <i>••••</i></strong>
                  <span className="featured-phone__month">Monthly overview　⌄</span>
                </div>

                <div className="featured-phone__summary">
                  <div>
                    <span>Income</span>
                    <strong><i />••••</strong>
                  </div>
                  <div>
                    <span>Expenses</span>
                    <strong><i />••••</strong>
                  </div>
                </div>

                <div className="featured-phone__chart">
                  <div className="featured-phone__section-heading">
                    <strong>Spending overview</strong>
                    <span>6 months</span>
                  </div>
                  <div className="featured-phone__bars" aria-hidden="true">
                    {chartBars.map((height, index) => (
                      <span
                        key={index}
                        style={{ height: `${height}%`, '--bar-i': index }}
                      />
                    ))}
                  </div>
                </div>

                <div className="featured-phone__transactions">
                  <div className="featured-phone__section-heading">
                    <strong>Recent transactions</strong>
                    <span>See all</span>
                  </div>
                  <div className="featured-phone__transaction">
                    <span className="featured-phone__transaction-icon" aria-hidden="true" />
                    <span className="featured-phone__transaction-lines" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                    <span className="featured-phone__transaction-value" aria-hidden="true" />
                  </div>
                  <div className="featured-phone__transaction">
                    <span className="featured-phone__transaction-icon featured-phone__transaction-icon--alt" aria-hidden="true" />
                    <span className="featured-phone__transaction-lines" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                    <span className="featured-phone__transaction-value" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="featured-work__note">Illustrative preview · replace with app screenshot</p>
        </div>
      </div>
    </section>
  )
}
