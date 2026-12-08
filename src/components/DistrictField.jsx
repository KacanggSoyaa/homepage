// DistrictField.jsx â€” the dotted "dome" from the design reference: concentric rings
// of dots around a state/district outline, drifting like the homepage particle field.
//
// The dots are baked into a few ring "shells" (offscreen canvases) that rotate at
// different speeds, so a frame costs a handful of drawImage calls instead of
// thousands of per-dot draws. The outline is a separate, non-rotating layer.

import { useEffect, useRef } from 'react'

const TAU = Math.PI * 2

// Small deterministic PRNG so the pattern is identical on every rebuild.
const createRandom = (seed) => {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 0x100000000
  }
}

// Soft dot sprites, stamped into the shell layers â€” one arc-free blit per dot
// while building, nothing per dot while animating.
const createSprite = (color) => {
  const sprite = document.createElement('canvas')
  sprite.width = 16
  sprite.height = 16
  const context = sprite.getContext('2d')
  const gradient = context.createRadialGradient(8, 8, 0, 8, 8, 8)
  gradient.addColorStop(0, `rgba(${color}, 1)`)
  gradient.addColorStop(0.4, `rgba(${color}, 0.8)`)
  gradient.addColorStop(1, `rgba(${color}, 0)`)
  context.fillStyle = gradient
  context.fillRect(0, 0, 16, 16)
  return sprite
}

// Rotation rate per shell, shared by the baked layers and the live sparkles so
// the twinkling dots travel with the shell they belong to.
const layerSpeed = (group) => -0.05 + group * 0.014

const buildLayers = (width, height, dpr, amber, pale, shape, center) => {
  const random = createRandom(15731)
  const narrow = width < 640
  // Narrow screens always centre the dome; wide ones follow the layout it sits behind.
  const centerX = width * (narrow ? 0.5 : center.x)
  const centerY = height * center.y
  const shapeHeight = Math.min(width, height) * (narrow ? 0.4 : shape.scale)
  const innerRadius = shapeHeight * 0.56
  const outerRadius = Math.hypot(width, height) * 0.44

  // Concentric shells of rings: a few tight rings, then a gap, so the dome reads
  // as banded like the reference instead of one flat disc of noise. Rings drift
  // into six spiral arms and are pushed around by a wobble, which stops the
  // pattern from looking like a radar target.
  const shells = 8
  const step = narrow ? 6 : 7
  const dots = []
  for (let shell = 0; shell < shells; shell++) {
    const from = innerRadius + ((outerRadius - innerRadius) * shell) / shells
    const to = innerRadius + ((outerRadius - innerRadius) * (shell + 0.78)) / shells
    for (let radius = from; radius < to; radius += step) {
      const depth = (radius - innerRadius) / (outerRadius - innerRadius)
      const count = Math.floor((TAU * radius) / (narrow ? 5.5 : 7))
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * TAU + random() * 0.012
        const arm = 0.5 + 0.5 * Math.sin(angle * 6 - radius * 0.014)
        if (random() > 0.74 + arm * 0.26) continue
        const wobble = Math.sin(angle * 6 + radius * 0.03) * (1 + depth * 3)
        dots.push({
          angle,
          radius: radius + wobble + (random() - 0.5) * 1.2,
          size: (0.9 + random() * 1.9) * (1 - depth * 0.25),
          alpha: (0.95 - depth * 0.6) * (0.45 + random() * 0.55),
          phase: random() * TAU,
          group: Math.min(2, Math.floor(depth * 3)),
          pale: random() < 0.06,
        })
      }
    }
  }

  // Three shells that spin at different rates: the inner one leads, so the dome
  // shears slowly the way the homepage galaxy does.
  const layers = [0, 1, 2].map((group) => {
    const to = innerRadius + ((outerRadius - innerRadius) * (group + 1)) / 3
    const shellDots = dots.filter((dot) => dot.group === group)
    const size = Math.ceil(2 * (to + step)) + 2
    const layer = document.createElement('canvas')
    layer.width = Math.round(size * dpr)
    layer.height = Math.round(size * dpr)
    const context = layer.getContext('2d')
    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    const middle = size / 2
    for (const dot of shellDots) {
      const x = middle + Math.cos(dot.angle) * dot.radius
      const y = middle + Math.sin(dot.angle) * dot.radius * 0.97
      context.globalAlpha = dot.alpha
      const sprite = dot.pale ? pale : amber
      context.drawImage(sprite, x - dot.size, y - dot.size, dot.size * 2, dot.size * 2)
    }
    return {
      canvas: layer,
      size,
      // Negative values drift counter-clockwise, so rotation reads as a swirl.
      speed: layerSpeed(group),
      phase: group * 2.1,
    }
  })

  // A sparse set of dots redrawn live so the field twinkles like the homepage
  // galaxy instead of moving as rigid sheets.
  const sparkles = dots
    .filter((dot, index) => index % 61 === 0)
    .map((dot) => ({
      angle: dot.angle,
      radius: dot.radius,
      group: dot.group,
      size: dot.size * 1.3,
      phase: dot.phase,
    }))

  // The outline stays put and never rotates; a spinning map reads as a logo,
  // not a place. Its dots are baked into one static layer too.
  const outline = new Path2D(shape.path)
  const spacing = 2.2 / shapeHeight
  const shapeSize = Math.ceil(shapeHeight * 1.06)
  const shapeLayer = document.createElement('canvas')
  shapeLayer.width = Math.round(shapeSize * dpr)
  shapeLayer.height = Math.round(shapeSize * dpr)
  const shapeContext = shapeLayer.getContext('2d')
  shapeContext.setTransform(dpr, 0, 0, dpr, 0, 0)
  const shapeMiddle = shapeSize / 2
  const sampler = document.createElement('canvas').getContext('2d')
  for (let u = 0; u <= 1; u += spacing) {
    for (let v = 0; v <= 1; v += spacing) {
      if (!sampler.isPointInPath(outline, u, v)) continue
      shapeContext.globalAlpha = 0.6 + random() * 0.4
      shapeContext.drawImage(
        pale,
        shapeMiddle + (u - shape.centerX) * shapeHeight - 1.35,
        shapeMiddle + (v - 0.5) * shapeHeight - 1.35,
        2.7,
        2.7,
      )
    }
  }

  return {
    centerX,
    centerY,
    innerRadius,
    layers,
    sparkles,
    shape: {
      canvas: shapeLayer,
      size: shapeSize,
      x: centerX - shapeMiddle,
      y: centerY - shapeMiddle,
    },
  }
}

export default function DistrictField({ shape, centerX = 0.6, centerY = 0.46 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const amber = createSprite('238, 174, 78')
    const pale = createSprite('255, 241, 214')
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let field = null
    let halo = null
    let frameId = 0

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      if (!width || !height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      field = buildLayers(width, height, dpr, amber, pale, shape, { x: centerX, y: centerY })
      halo = context.createRadialGradient(
        field.centerX,
        field.centerY,
        0,
        field.centerX,
        field.centerY,
        field.innerRadius * 2.1,
      )
      halo.addColorStop(0, 'rgba(232, 168, 72, 0.34)')
      halo.addColorStop(0.35, 'rgba(205, 136, 42, 0.12)')
      halo.addColorStop(1, 'rgba(205, 136, 42, 0)')
    }

    const draw = (time) => {
      if (!field || !width || !height) return
      const seconds = motionPreference.matches ? 0 : time * 0.001
      // Scroll pushes the dome outward a little, the same idea as the homepage
      // galaxy widening as the page moves.
      const progress = motionPreference.matches
        ? 0
        : Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1)
      const stretch = 1 + progress * 0.07
      const { centerX, centerY } = field

      context.clearRect(0, 0, width, height)
      context.fillStyle = halo
      context.fillRect(0, 0, width, height)

      for (const layer of field.layers) {
        const radius = (layer.size / 2) * stretch
        context.save()
        context.translate(centerX, centerY)
        context.rotate(seconds * layer.speed + progress * 0.3 * layer.speed)
        // A slow opacity breath keeps the shells from looking like rigid decals.
        context.globalAlpha = 0.9 + Math.sin(seconds * 0.8 + layer.phase) * 0.1
        context.drawImage(layer.canvas, -radius, -radius, radius * 2, radius * 2)
        context.restore()
      }

      for (const sparkle of field.sparkles) {
        const speed = layerSpeed(sparkle.group)
        const angle = sparkle.angle + seconds * speed + progress * 0.3 * speed
        const distance = sparkle.radius * stretch
        const x = centerX + Math.cos(angle) * distance
        const y = centerY + Math.sin(angle) * distance * 0.97
        const size = sparkle.size * (0.85 + Math.sin(seconds * 2.1 + sparkle.phase) * 0.15)
        context.globalAlpha = 0.2 + 0.75 * Math.abs(Math.sin(seconds * 1.3 + sparkle.phase))
        context.drawImage(pale, x - size, y - size, size * 2, size * 2)
      }

      context.globalAlpha = 0.92 + Math.sin(seconds * 1.2) * 0.08
      context.drawImage(
        field.shape.canvas,
        field.shape.x,
        field.shape.y,
        field.shape.size,
        field.shape.size,
      )
      context.globalAlpha = 1
    }

    let visible = true
    const renderFrame = (time) => {
      frameId = 0
      draw(time)
      if (!motionPreference.matches && visible) {
        frameId = window.requestAnimationFrame(renderFrame)
      }
    }

    const startAnimation = () => {
      if (!frameId && visible) frameId = window.requestAnimationFrame(renderFrame)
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
      resize()
      if (motionPreference.matches) draw(0)
    }

    // Stop the loop once the dome has scrolled out of view; the page continues
    // well past each field.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) startAnimation()
        else if (frameId) {
          window.cancelAnimationFrame(frameId)
          frameId = 0
        }
      },
      { rootMargin: '10% 0px' },
    )

    resize()
    if (motionPreference.matches) draw(0)
    else startAnimation()

    window.addEventListener('resize', handleResize)
    motionPreference.addEventListener('change', handleMotionChange)
    observer.observe(canvas)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
      motionPreference.removeEventListener('change', handleMotionChange)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [shape, centerX, centerY])

  return <canvas aria-hidden="true" className="district-field" ref={canvasRef} />
}


