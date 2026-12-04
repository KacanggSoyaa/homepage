// HonorsBadge.jsx — a small laurel badge at the bottom-right of the hero.
// It opens the student leadership and competition milestones in a dialog.

import { useEffect, useRef, useState } from 'react'
import { achievements } from '../../data/achievements.js'
import { CloseIcon, LaurelIcon } from '../../components/Icons.jsx'

// Only entries with a kind are ready to show; the placeholder rows stay out.
const honors = achievements.filter((achievement) => achievement.kind)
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
            className="absolute inset-0 bg-ink-950/55 dark:bg-space-950/80 backdrop-blur-sm"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="honors-dialog-title"
            className="relative w-full sm:max-w-xl max-h-[100dvh] sm:max-h-[88dvh]
                       overflow-y-auto overscroll-contain feed-scroll
                       bg-paper-100 dark:bg-space-900
                       border-ink-200/20 dark:border-paper-50/10 border
                       rounded-t-2xl sm:rounded-2xl
                       shadow-2xl shadow-ink-950/25 dark:shadow-black/60
                       animate-sheet-rise"
          >
            <div className="flex items-start justify-between gap-4 px-6 pt-6 sm:px-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
                  Honors &amp; Leadership
                </p>
                <h2
                  id="honors-dialog-title"
                  className="mt-2 font-display text-2xl font-medium tracking-tight sm:text-3xl"
                >
                  Milestones so far
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-600 dark:text-paper-200/65">
                  Leadership roles and competition results from my studies, with
                  more to come.
                </p>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close honors and leadership"
                className="w-9 h-9 -mr-2 flex items-center justify-center rounded-full
                           text-ink-600 dark:text-paper-200/60
                           hover:text-blue hover:bg-ink-900/5 dark:hover:bg-paper-50/5
                           transition-colors shrink-0"
              >
                <CloseIcon />
              </button>
            </div>

            <ol className="mt-7 border-l border-ink-200/30 dark:border-paper-50/15 px-6 pb-8 ml-8 sm:px-8 sm:ml-10">
              {honors.map((achievement) => (
                <li key={achievement.id} className="relative pb-8 pl-6 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.82rem] top-1.5 size-2.5 rounded-full
                               border border-cyan bg-paper-100 dark:bg-space-900
                               shadow-[0_0_12px_rgba(82,211,229,0.55)]"
                  />
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                    <span className="text-cyan">{achievement.date}</span>
                    <span className="text-ink-600/40 dark:text-paper-200/30">/</span>
                    <span className="text-ink-600 dark:text-paper-200/60">
                      {achievement.kind}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-medium leading-snug">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-paper-200/70">
                    {achievement.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </>
  )
}
