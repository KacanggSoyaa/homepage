// Magnetic.jsx — pointer-magnet wrapper for CTAs.
// Nudges the wrapped control a few pixels toward the cursor while hovered,
// then eases it back on leave. Stays put on touch devices and for
// prefers-reduced-motion users (same guards as CustomCursor/TiltCard).

import { useEffect, useRef } from 'react'

export default function Magnetic({ strength = 0.28, className = '', children }) {
  const ref = useRef(null)
  const enabled = useRef(false)

  useEffect(() => {
    enabled.current =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const handleMove = (event) => {
    const node = ref.current
    if (!node || !enabled.current) return
    const bounds = node.getBoundingClientRect()
    const x = (event.clientX - bounds.left - bounds.width / 2) * strength
    const y = (event.clientY - bounds.top - bounds.height / 2) * strength
    node.style.transition = 'transform 120ms ease-out'
    node.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  const reset = () => {
    const node = ref.current
    if (!node) return
    node.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)'
    node.style.transform = ''
  }

  return (
    <span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </span>
  )
}
