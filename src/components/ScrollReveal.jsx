// ScrollReveal.jsx — reusable scroll-triggered reveal animation wrapper.
// Wraps any element and fades/slides it into view the first time it scrolls
// into the viewport, giving the portfolio a polished, professional feel.
//
// Props:
//   - as        : tag to render (default "div") — accepts any HTML element
//   - delay     : optional fixed transition-delay in ms (overrides auto-stagger)
//   - step      : ms between elements revealed in the same scroll beat (default 70)
//   - maxDelay  : cap on the auto-stagger, in ms (default 280)
//   - y         : vertical offset in px for the entrance slide (default 24)
//   - blur      : optional starting blur in px (default 0)
//   - scale     : optional starting scale (default 1)
//   - duration  : transition duration in ms (default 600)
//   - className : extra classes merged onto the wrapper
//   - children  : content to reveal
//
// Elements whose observers fire in the same frame reveal as a staggered
// cascade; an element that scrolls in on its own animates immediately, so long
// lists never build up a lag. Uses IntersectionObserver (with a CSS fallback so
// content is always visible if the API is unavailable). `prefers-reduced-motion`
// users see elements immediately without animation.

import { useEffect, useRef, useState, createElement } from 'react'

// Callbacks IntersectionObserver delivers in the same frame arrive back-to-back,
// so this window groups only elements that genuinely appear together.
const BATCH_MS = 100
let batchCount = 0
let batchTime = -Infinity

export default function ScrollReveal({
  as = 'div',
  delay = null,
  step = 70,
  maxDelay = 280,
  y = 24,
  blur = 0,
  scale = 1,
  duration = 600,
  className = '',
  children,
}) {
  const ref = useRef(null)
  // Whether this element has entered the viewport (and been revealed)
  const [visible, setVisible] = useState(false)
  const [staggerDelay, setStaggerDelay] = useState(0)

  useEffect(() => {
    const node = ref.current

    // Respect prefers-reduced-motion: show content immediately with no animation.
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // If IntersectionObserver is unavailable or the user prefers reduced motion,
    // just show the content immediately without any scroll animation.
    if (!node || typeof IntersectionObserver === 'undefined' || prefersReducedMotion) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          // Auto-stagger: keep counting while elements keep arriving in the
          // same beat, and start over once the page pauses or a new group
          // scrolls in on its own.
          if (delay === null) {
            const now = performance.now()
            if (now - batchTime > BATCH_MS) batchCount = 0
            setStaggerDelay(Math.min(batchCount * step, maxDelay))
            batchCount += 1
            batchTime = now
          }

          setVisible(true)
          // Once revealed, stop observing (animate only the first time)
          observer.unobserve(entry.target)
        })
      },
      // Trigger slightly before the element fully enters view
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [delay, step, maxDelay])

  // Inline style: initial hidden state, then a smooth transition to visible.
  const style = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1)' : `translateY(${y}px) scale(${scale})`,
    filter: blur ? (visible ? 'blur(0px)' : `blur(${blur}px)`) : undefined,
    transition: `opacity ${duration}ms cubic-bezier(0.22,1,0.36,1), transform ${duration}ms cubic-bezier(0.22,1,0.36,1)${blur ? `, filter ${duration}ms cubic-bezier(0.22,1,0.36,1)` : ''}`,
    transitionDelay: `${delay ?? staggerDelay}ms`,
    willChange: blur ? 'opacity, transform, filter' : 'opacity, transform',
  }

  return createElement(
    as,
    { ref, style, className: className, 'data-revealed': visible ? 'true' : 'false' },
    children,
  )
}
