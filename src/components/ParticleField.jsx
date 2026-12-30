import { useEffect, useRef } from 'react'

const TAU = Math.PI * 2

const createParticles = (count, shape) => {
  let seed = shape === 'sphere' ? 9713 : 193
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 0x100000000
  }

  if (shape === 'sphere') {
    // Round dust cloud: dense toward the core, flattened slightly so it reads
    // as a 3D mind rather than a flat disc.
    return Array.from({ length: count }, () => {
      const dirZ = random() * 2 - 1
      const dirAngle = random() * TAU
      const ring = Math.sqrt(1 - dirZ * dirZ)
      const radius = Math.pow(random(), 1.8) * 0.9 + 0.05
      return {
        x: Math.cos(dirAngle) * ring * radius,
        y: dirZ * radius * 0.72,
        z: Math.sin(dirAngle) * ring * radius,
        size: 0.65 + random() * 1.35,
        tint: random(),
        bright: random() > 0.94,
        phase: random() * TAU,
      }
    })
  }

  return Array.from({ length: count }, () => {
    const radius = Math.pow(random(), 1.7)
    const arm = Math.floor(random() * 4) * (TAU / 4)
    const spread = (random() - 0.5) * (0.42 + (1 - radius) * 0.5)
    return {
      radius,
      logRadius: Math.log(radius + 0.05),
      speed: 1.2 - radius * 0.55,
      angle: arm + spread,
      height: (random() - 0.5) * 0.11 * (1 - radius * 0.6),
      size: 0.65 + random() * 1.35,
      tint: random(),
      bright: random() > 0.94,
      phase: random() * TAU,
    }
  })
}

const createGlowSprite = () => {
  const sprite = document.createElement('canvas')
  sprite.width = 64
  sprite.height = 64
  const context = sprite.getContext('2d')
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
  gradient.addColorStop(0.2, 'rgba(228, 233, 240, 0.45)')
  gradient.addColorStop(1, 'rgba(205, 212, 222, 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  return sprite
}

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export default function ParticleField({ active, mono = false, shape = 'galaxy' }) {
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

    const glowSprite = createGlowSprite()
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sphere = shape === 'sphere'
    let width = 0
    let height = 0
    let scale = 1
    let particles = []
    let frameId = 0
    // Pointer parallax: target in [-0.5, 0.5] from the viewport centre, eased
    // each frame so the galaxy drifts toward the cursor without snapping.
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const handlePointerMove = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return
      pointer.targetX = clamp(event.clientX / Math.max(window.innerWidth, 1) - 0.5, -0.5, 0.5)
      pointer.targetY = clamp(event.clientY / Math.max(window.innerHeight, 1) - 0.5, -0.5, 0.5)
    }

    const resetPointer = () => {
      pointer.targetX = 0
      pointer.targetY = 0
    }

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width || window.innerWidth
      height = bounds.height || window.innerHeight
      scale = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)

      const count = width < 640 ? 600 : 1400
      if (particles.length !== count) particles = createParticles(count, shape)
    }

    const draw = (time) => {
      if (!width || !height) return

      const scrollRange = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      // Complete the change within two screens so it is visible while scrolling.
      const progress = motionPreference.matches
        ? 0
        : clamp(window.scrollY / Math.min(scrollRange, window.innerHeight * 2), 0, 1)

      const mobile = width < 640
      const reduceMotion = motionPreference.matches
      if (reduceMotion) {
        pointer.x = 0
        pointer.y = 0
      } else {
        pointer.x += (pointer.targetX - pointer.x) * 0.07
        pointer.y += (pointer.targetY - pointer.y) * 0.07
      }
      const parallaxX = pointer.x
      const parallaxY = pointer.y
      const spin = time * 0.00011 + progress * 1.6
      const yaw = time * 0.00004 + progress * 0.55 + parallaxX * 0.22
      const tilt =
        (sphere ? -0.18 : -0.62) +
        progress * 0.2 +
        Math.sin(time * 0.00006) * 0.05 +
        parallaxY * 0.12
      const cosYaw = Math.cos(yaw)
      const sinYaw = Math.sin(yaw)
      const cosTilt = Math.cos(tilt)
      const sinTilt = Math.sin(tilt)
      const sphereSpin = time * 0.00009 + progress * 0.9
      const cosSpin = Math.cos(sphereSpin)
      const sinSpin = Math.sin(sphereSpin)
      const radiusPx =
        Math.min(width, height) *
        (sphere ? (mobile ? 0.58 : 0.46) : 0.6) *
        (mobile ? 0.93 : 1) *
        (1 + progress * 0.32)
      const centerX = width * (sphere && !mobile ? 0.76 : 0.5) + parallaxX * width * 0.045
      const centerY =
        height * (sphere ? 0.4 : 0.47) - progress * height * 0.05 + parallaxY * height * 0.045
      const opacity = (mobile ? 0.5 : 0.9) * (1 - progress * 0.15)
      const winding = 3.4 + progress * 1.4

      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'

      const halo = context.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radiusPx * 0.9,
      )
      halo.addColorStop(0, mono ? `rgba(238, 242, 248, ${0.3 * opacity})` : `rgba(110, 205, 255, ${0.2 * opacity})`)
      halo.addColorStop(0.28, mono ? `rgba(205, 214, 228, ${0.1 * opacity})` : `rgba(70, 120, 235, ${0.08 * opacity})`)
      halo.addColorStop(1, mono ? 'rgba(205, 214, 228, 0)' : 'rgba(70, 120, 235, 0)')
      context.fillStyle = halo
      context.fillRect(0, 0, width, height)

      if (mono) {
        const core = context.createRadialGradient(
          centerX, centerY, 0,
          centerX, centerY, radiusPx * 0.16,
        )
        core.addColorStop(0, `rgba(255, 255, 255, ${0.55 * opacity})`)
        core.addColorStop(1, 'rgba(255, 255, 255, 0)')
        context.fillStyle = core
        context.fillRect(0, 0, width, height)
      }

      for (const particle of particles) {
        let x, y, z
        if (sphere) {
          x = particle.x * cosSpin - particle.z * sinSpin
          y = particle.y
          z = particle.x * sinSpin + particle.z * cosSpin
        } else {
          const r = particle.radius
          const angle =
            particle.angle + particle.logRadius * winding + spin * particle.speed
          x = Math.cos(angle) * r
          z = Math.sin(angle) * r
          y = particle.height + Math.sin(angle * 2 + spin) * 0.018 * r
        }

        const flatY = y * cosTilt - z * sinTilt
        const flatZ = y * sinTilt + z * cosTilt
        const rotatedX = x * cosYaw + flatZ * sinYaw
        const rotatedZ = -x * sinYaw + flatZ * cosYaw
        const perspective = 1 / (1 + rotatedZ * 0.28)

        const pointX = centerX + rotatedX * radiusPx * perspective
        const pointY = centerY + flatY * radiusPx * perspective
        if (pointX < 0 || pointX > width || pointY < 0 || pointY > height) continue

        const depthLight = clamp((rotatedZ + 1) / 2, 0, 1)
        const shimmer = 0.78 + Math.sin(time * 0.001 + particle.phase) * 0.16
        const alpha = (0.3 + depthLight * 0.55) * opacity * shimmer * (mono ? 1.15 : 1)
        const dot = particle.size * perspective * (mobile ? 0.75 : 1)
        let fill
        if (mono) {
          const tone = particle.tint > 0.65 ? 255 : 226
          fill = `rgba(${tone}, ${tone}, ${tone}, ${alpha})`
        } else {
          const mix = particle.tint > 0.65 ? 1 : progress
          fill = `rgba(${Math.round(109 - 14 * mix)}, ${Math.round(153 + 78 * mix)}, ${Math.round(255 - 8 * mix)}, ${alpha})`
        }

        if (particle.bright) {
          const glowSize = dot * 16 * (0.8 + progress * 0.4)
          context.globalAlpha = alpha * 0.5
          context.drawImage(
            glowSprite,
            pointX - glowSize / 2,
            pointY - glowSize / 2,
            glowSize,
            glowSize,
          )
          context.globalAlpha = 1
        }

        context.fillStyle = fill
        context.beginPath()
        context.arc(pointX, pointY, dot, 0, TAU)
        context.fill()
      }

      context.globalCompositeOperation = 'source-over'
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
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('blur', resetPointer)
    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('blur', resetPointer)
      motionPreference.removeEventListener('change', handleMotionChange)
      if (frameId) window.cancelAnimationFrame(frameId)
      // Deactivating only stops the loop; the last frame stays painted unless
      // the canvas is wiped, which left the galaxy showing over other routes.
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [active, mono, shape])

  return <canvas aria-hidden="true" className="particle-field" ref={canvasRef} />
}
