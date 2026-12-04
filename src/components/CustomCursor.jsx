// CustomCursor.jsx — smooth trailing cursor ring, inspired by prichard.hu.
// A ring and dot chase the pointer with different easing, then grow over
// interactive elements. Disabled for touch and reduced-motion users.

import { useEffect, useRef } from 'react'

const INTERACTIVE =
  'a, button, input, textarea, select, label, summary, [role="button"]'

export default function CustomCursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    const ring = ringRef.current
    const dot = dotRef.current
    const root = document.documentElement
    const target = { x: 0, y: 0 }
    const ringPos = { x: 0, y: 0 }
    const dotPos = { x: 0, y: 0 }

    let frame = 0
    let visible = false
    let hovering = false

    const render = () => {
      frame = 0
      ringPos.x += (target.x - ringPos.x) * 0.14
      ringPos.y += (target.y - ringPos.y) * 0.14
      dotPos.x += (target.x - dotPos.x) * 0.38
      dotPos.y += (target.y - dotPos.y) * 0.38

      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0)`

      const settled =
        Math.abs(target.x - ringPos.x) < 0.1 &&
        Math.abs(target.y - ringPos.y) < 0.1
      if (!settled) frame = window.requestAnimationFrame(render)
    }

    const onMove = (event) => {
      target.x = event.clientX
      target.y = event.clientY

      if (!visible) {
        visible = true
        ringPos.x = dotPos.x = target.x
        ringPos.y = dotPos.y = target.y
        root.classList.add('has-custom-cursor')
        ring.classList.add('is-visible')
        dot.classList.add('is-visible')
      }

      const overInteractive = Boolean(
        event.target instanceof Element &&
          event.target.closest(INTERACTIVE),
      )
      if (overInteractive !== hovering) {
        hovering = overInteractive
        ring.classList.toggle('is-hovering', hovering)
      }

      if (!frame) frame = window.requestAnimationFrame(render)
    }

    const hide = () => {
      visible = false
      root.classList.remove('has-custom-cursor')
      ring.classList.remove('is-visible')
      dot.classList.remove('is-visible')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', hide)
    window.addEventListener('blur', hide)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', hide)
      window.removeEventListener('blur', hide)
      root.classList.remove('has-custom-cursor')
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="site-cursor">
        <span className="site-cursor__ring" />
      </div>
      <div ref={dotRef} aria-hidden="true" className="site-cursor__dot">
        <span className="site-cursor__point" />
      </div>
    </>
  )
}
