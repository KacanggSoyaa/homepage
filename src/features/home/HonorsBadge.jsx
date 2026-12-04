// HonorsBadge.jsx — a small laurel badge at the bottom-right of the hero.
// It opens the student leadership and competition milestones in a dialog.

import { useEffect, useRef, useState } from 'react'
import { achievements } from '../../data/achievements.js'
import { CloseIcon, LaurelIcon } from '../../components/Icons.jsx'

// Only entries with a kind are ready to show; the placeholder rows stay out.
// Newest first puts the current year at the top of the timeline.
const honors = achievements
  .filter((achievement) => achievement.kind)
  .sort((a, b) => b.date.localeCompare(a.date))
const years = [...new Set(honors.map((achievement) => achievement.date))].sort()
const yearLabel = years.length
  ? `${years[0]} – ${years.length > 1 ? years[years.length - 1] : 'Present'}`
  : ''

export default function HonorsBadge() {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return

    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setOpen(false)
      }
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }

    const root = document.documentElement
    const overflow = root.style.overflow
    const padding = root.style.paddingRight
    const gap = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    if (gap > 0) root.style.paddingRight = `${gap}px`

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      root.style.overflow = overflow
      root.style.paddingRight = padding
      triggerRef.current?.focus()
    }
  }, [open])

  if (!honors.length) return null

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="honors-badge"
      >
        <LaurelIcon className="honors-badge__laurel honors-badge__laurel--left" />
        <span className="honors-badge__inner">
          <span className="honors-badge__stars" aria-hidden="true">
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </span>
          <span className="honors-badge__title">Honors &amp; Leadership</span>
          <span className="honors-badge__years">{yearLabel}</span>
        </span>
        <LaurelIcon className="honors-badge__laurel honors-badge__laurel--right" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center animate-sheet-fade">
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-ink-950/60 dark:bg-space-950/85 backdrop-blur-sm"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="honors-dialog-title"
            className="relative w-full max-w-5xl max-h-[100dvh] sm:max-h-[90dvh]
                       overflow-y-auto overscroll-contain feed-scroll
                       bg-paper-100 dark:bg-space-950
                       border-ink-200/20 dark:border-paper-50/10 border
                       rounded-t-3xl sm:rounded-3xl
                       shadow-2xl shadow-ink-950/25 dark:shadow-black/60
                       animate-sheet-rise"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close honors and leadership"
              className="absolute right-4 top-4 z-10 w-10 h-10 flex items-center justify-center rounded-full
                         text-ink-600 dark:text-paper-200/60
                         hover:text-blue hover:bg-ink-900/5 dark:hover:text-cyan dark:hover:bg-paper-50/5
                         transition-colors"
            >
              <CloseIcon />
            </button>

            <header className="px-6 pb-5 pt-12 text-center sm:px-10 sm:pb-7 sm:pt-14">
              <h2
                id="honors-dialog-title"
                className="font-display text-4xl font-medium tracking-tight sm:text-5xl"
              >
                Honors &amp; <span className="honors-dialog__accent">Leadership</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-600 dark:text-paper-200/70 sm:text-base">
                Leadership roles, academic honors and competition results from my
                studies, with more to come.
              </p>
            </header>

            <div className="px-5 pb-10 sm:px-10 sm:pb-12">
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
                      <h3 className="honors-entry__award">{achievement.title}</h3>
                      <span className="honors-entry__project">
                        {achievement.kind}
                      </span>
                      <p className="honors-entry__desc">
                        {achievement.description}
                      </p>
                      <span className="honors-entry__year">{achievement.date}</span>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
