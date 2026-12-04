// HonorsPopup.jsx — the honors timeline shown as a full-page popup over the
// site. The site chrome stays behind it; the close button sits top-right.

import { createPortal } from 'react-dom'
import { achievements } from '../../data/achievements.js'
import { CloseIcon } from '../../components/Icons.jsx'

// Only entries with a kind are ready to show; the placeholder rows stay out.
// Newest first puts the current year at the top of the timeline.
const honors = achievements
  .filter((achievement) => achievement.kind)
  .sort((a, b) => b.date.localeCompare(a.date))

export default function HonorsPopup({ onClose, closeRef }) {
  // Portal to <body> so the popup sits above the navbar's stacking context.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="honors-title"
      className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain feed-scroll
                 bg-paper-50 dark:bg-space-950 animate-sheet-fade"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close honors and leadership"
        className="fixed right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full
                   text-ink-600 transition-colors hover:bg-ink-900/5 hover:text-blue
                   dark:text-paper-200/60 dark:hover:bg-paper-50/5 dark:hover:text-cyan"
      >
        <CloseIcon />
      </button>

      <section className="relative min-h-[100svh] py-16 sm:py-20 animate-sheet-rise">
        <div className="container-page">
          <header className="text-center">
            <h1
              id="honors-title"
              className="font-display text-4xl font-medium tracking-tight sm:text-5xl"
            >
              Honors &amp; <span className="honors-accent">Leadership</span>
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-600 dark:text-paper-200/70 sm:text-base">
              Leadership roles, academic honors and competition results from my
              studies, with more to come.
            </p>
          </header>

          <div className="mt-12 sm:mt-14">
            <ol className="honors-timeline">
              {honors.map((achievement, index) => (
                <li
                  key={achievement.id}
                  className={`honors-entry honors-entry--${
                    index % 2 === 0 ? 'right' : 'left'
                  }`}
                >
                  <span className="honors-entry__node" aria-hidden="true" />

                  <article className="honors-entry__card">
                    <div className="honors-entry__stars" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, star) => (
                        <span key={star}>★</span>
                      ))}
                    </div>
                    <h2 className="honors-entry__award">{achievement.title}</h2>
                    <span className="honors-entry__project">
                      {achievement.kind}
                    </span>
                    <p className="honors-entry__desc">
                      {achievement.description}
                    </p>
                    <span className="honors-entry__year">
                      {achievement.date}
                    </span>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  )
}
