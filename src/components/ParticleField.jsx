import { useEffect, useRef } from 'react'

const TAU = Math.PI * 2

const createParticles = (count) => {
  let seed = 193
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 0x100000000
  }

  return Array.from({ length: count }, () => ({
    u: random() * TAU,
    v: random() * TAU,
    phase: random() * TAU,
    size: 0.85 + random() * 1.15,
    tint: random(),
  }))
}

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export default function ParticleField({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return

    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) {
      console.error('Unable to initialize the background particle canvas.')
      return
    }

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let scale = 1
    let particles = []
    let frameId = 0

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width || window.innerWidth
      height = bounds.height || window.innerHeight
      scale = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)

      const count = width < 640 ? 800 : 2200
      if (particles.length !== count) particles = createParticles(count)
    }

    const draw = (time) => {
      if (!width || !height) return

      const scrollRange = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      const progress = motionPreference.matches
        ? 0
        : clamp(window.scrollY / scrollRange, 0, 1)
      const morphAmount = clamp(progress * 1.35, 0, 1)
      const morph = morphAmount * morphAmount * (3 - 2 * morphAmount)
      const phase = time * 0.00022 + progress * 3.2
      const rotateY = time * 0.000065 + progress * 2.4
      const rotateX = -0.36 + Math.sin(time * 0.00008) * 0.1 + progress * 0.45
      const cosY = Math.cos(rotateY)
      const sinY = Math.sin(rotateY)
      const cosX = Math.cos(rotateX)
      const sinX = Math.sin(rotateX)
      const mobile = width < 640
      const size = mobile ? 0.48 : Math.min(width / 1100, 1.1)
      const centerX = width * (mobile ? 0.79 : 0.68) - progress * width * 0.08
      const centerY = height * (mobile ? 0.34 : 0.41) - progress * height * 0.06
      const opacity = (mobile ? 0.48 : 0.95) * (1 - progress * 0.38)
      const perspective = 440

      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'

      for (const particle of particles) {
        const { u, v } = particle
        const twist = v + u * 1.15 + phase
        const tubeRadius = 24 + 8 * Math.sin(u * 3 - v + phase)
        const majorRadius = 84 + 18 * Math.sin(u * 2 + phase * 0.65)
        const ringRadius = majorRadius + tubeRadius * Math.cos(twist)
        const ringX = ringRadius * Math.cos(u)
        const ringY = ringRadius * Math.sin(u) * 1.55 + 12 * Math.sin(u * 3 + phase)
        const ringZ = tubeRadius * Math.sin(twist) + 8 * Math.cos(u * 2 + phase)

        const ribbonPhase = v + u * 0.8 + phase
        const ribbonWidth = 19 + 7 * Math.sin(u * 2.5 - v + phase)
        const ribbonX =
          82 * Math.sin(u * 2) +
          14 * Math.sin(u * 3 + phase) +
          ribbonWidth * Math.cos(ribbonPhase)
        const ribbonY =
          125 * Math.sin(u) + ribbonWidth * 0.7 * Math.sin(ribbonPhase)
        const ribbonZ =
          34 * Math.cos(u * 2 + phase * 0.35) +
          ribbonWidth * Math.sin(ribbonPhase)

        const x = ringX + (ribbonX - ringX) * morph
        const y = ringY + (ribbonY - ringY) * morph
        const z = ringZ + (ribbonZ - ringZ) * morph

        const rotatedX = x * cosY + z * sinY
        const rotatedZ = -x * sinY + z * cosY
        const projectedY = y * cosX - rotatedZ * sinX
        const depth = y * sinX + rotatedZ * cosX
        const perspectiveScale = perspective / (perspective + depth)
        const pointX = centerX + rotatedX * perspectiveScale * size
        const pointY = centerY + projectedY * perspectiveScale * size

        if (pointX < 0 || pointX > width || pointY < 0 || pointY > height) continue

        const depthLight = clamp((depth + 80) / 160, 0, 1)
        const shimmer = 0.72 + Math.sin(time * 0.001 + particle.phase) * 0.18
        const alpha = (0.22 + depthLight * 0.58) * opacity * shimmer
        const color = particle.tint > 0.65 ? '95, 231, 247' : '109, 153, 255'

        context.fillStyle = `rgba(${color}, ${alpha})`
        context.beginPath()
        context.arc(
          pointX,
          pointY,
          particle.size * perspectiveScale * size,
          0,
          TAU,
        )
        context.fill()
      }
    }

    const renderFrame = (time) => {
      frameId = 0
      draw(time)
      if (!motionPreference.matches) frameId = window.requestAnimationFrame(renderFrame)
    }

    const startAnimation = () => {
      if (!frameId) frameId = window.requestAnimationFrame(renderFrame)
    }

    const handleMotionChange = () => {
      if (motionPreference.matches) {
        if (frameId) window.cancelAnimationFrame(frameId)
        frameId = 0
        draw(0)
      } else {
        startAnimation()
      }
    }

    const handleResize = () => {
      resizeCanvas()
      if (motionPreference.matches) draw(0)
    }

    resizeCanvas()
    if (motionPreference.matches) draw(0)
    else startAnimation()

    window.addEventListener('resize', handleResize)
    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      window.removeEventListener('resize', handleResize)
      motionPreference.removeEventListener('change', handleMotionChange)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [active])

  return <canvas aria-hidden="true" className="particle-field" ref={canvasRef} />
}
