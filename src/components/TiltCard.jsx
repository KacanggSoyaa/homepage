// TiltCard.jsx — pointer-driven 3D tilt for the tools grid.
// A small spring integrator eases the tilt and hover scale toward the pointer
// each frame, so the card leans with weight and settles with a slight
// overshoot. Values are written into CSS custom properties (see .tilt-card in
// index.css) so the browser paints on the compositor. Stays flat on touch
// devices and for prefers-reduced-motion.

import { useEffect, useRef } from 'react'

// Spring feel: higher stiffness = snappier pull, lower damping = more bounce.
const STIFFNESS = 0.16
const DAMPING = 0.72
const MAX_TILT = 11 // degrees at the card edge
const HOVER_SCALE = 1.015

export default function TiltCard({ className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = { x: 0, y: 0, scale: 1 }
    const current = { x: 0, y: 0, scale: 1 }
    const velocity = { x: 0, y: 0, scale: 0 }
    let frame = 0

    const paint = () => {
      node.style.setProperty('--tilt-x', `${current.x.toFixed(2)}deg`)
      node.style.setProperty('--tilt-y', `${current.y.toFixed(2)}deg`)
      node.style.setProperty('--tilt-scale', current.scale.toFixed(4))
    }

    const step = () => {
      frame = 0
      let moving = false
      for (const key of ['x', 'y', 'scale']) {
        velocity[key] = (velocity[key] + (target[key] - current[key]) * STIFFNESS) * DAMPING
        current[key] += velocity[key]
        if (
          Math.abs(target[key] - current[key]) > 0.002 ||
          Math.abs(velocity[key]) > 0.002
        ) {
          moving = true
        } else {
          current[key] = target[key]
          velocity[key] = 0
        }
      }
      paint()
      if (moving) frame = window.requestAnimationFrame(step)
    }

    const wake = () => {
      if (!frame) frame = window.requestAnimationFrame(step)
    }

    const handleMove = (event) => {
      // Coarse pointers get the flat card; only a real mouse tilts it.
      if (event.pointerType !== 'mouse') return
      const bounds = node.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width
      const y = (event.clientY - bounds.top) / bounds.height
      target.x = (y - 0.5) * MAX_TILT
      target.y = (0.5 - x) * MAX_TILT
      target.scale = HOVER_SCALE
      node.style.setProperty('--glare-x', `${x * 100}%`)
      node.style.setProperty('--glare-y', `${y * 100}%`)
      wake()
    }

    const reset = (event) => {
      if (event.pointerType !== 'mouse') return
      target.x = 0
      target.y = 0
      target.scale = 1
      node.style.setProperty('--glare-x', '50%')
      node.style.setProperty('--glare-y', '50%')
      wake()
    }

    node.addEventListener('pointermove', handleMove)
    node.addEventListener('pointerleave', reset)
    return () => {
      node.removeEventListener('pointermove', handleMove)
      node.removeEventListener('pointerleave', reset)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className={`tilt-card ${className}`}>
      {children}
    </div>
  )
}
