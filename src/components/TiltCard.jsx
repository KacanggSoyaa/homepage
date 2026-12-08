// TiltCard.jsx — pointer-driven 3D tilt for the tools grid.
// Writes the tilt and glare position into CSS custom properties (see .tilt-card
// in index.css) so the browser does the animation on the compositor. Stays flat
// on touch devices and for prefers-reduced-motion.

import { useRef } from 'react'

export default function TiltCard({ className = '', children }) {
  const ref = useRef(null)

  const handleMove = (event) => {
    const node = ref.current
    // Coarse pointers get the flat card; only a real mouse tilts it.
    if (!node || event.pointerType !== 'mouse') return
    const bounds = node.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    node.style.setProperty('--tilt-x', `${(y - 0.5) * 11}deg`)
    node.style.setProperty('--tilt-y', `${(0.5 - x) * 11}deg`)
    node.style.setProperty('--glare-x', `${x * 100}%`)
    node.style.setProperty('--glare-y', `${y * 100}%`)
  }

  const reset = () => {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--tilt-x', '0deg')
    node.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`tilt-card ${className}`}
    >
      {children}
    </div>
  )
}
