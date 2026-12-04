// HonorsBadge.jsx — a small laurel badge at the bottom-right of the hero.
// It opens the leadership and competition milestones as a full-page popup.

import { useEffect, useRef, useState } from 'react'
import { achievements } from '../../data/achievements.js'
import { LaurelIcon } from '../../components/Icons.jsx'
import HonorsPopup from './HonorsPopup.jsx'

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
        <HonorsPopup onClose={() => setOpen(false)} closeRef={closeRef} />
      )}
    </>
  )
}
