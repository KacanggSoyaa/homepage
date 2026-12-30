import { useEffect, useRef } from 'react'

// Exposes how far a section has scrolled into view as the `--enter` custom
// property: 0 before it reaches the viewport, 1 once its top passes ~35% up.
// The CSS fallback is 1 so content stays visible without JS or reduced motion.
export default function useSceneEnter() {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      if (motionPreference.matches) {
        node.style.setProperty('--enter', '1')
        return
      }
      const rect = node.getBoundingClientRect()
      const start = window.innerHeight * 0.95
      const end = window.innerHeight * 0.35
      const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1)
      node.style.setProperty('--enter', progress.toFixed(3))
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    motionPreference.addEventListener('change', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motionPreference.removeEventListener('change', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return ref
}
