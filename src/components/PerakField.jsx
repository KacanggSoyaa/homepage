// PerakField.jsx — the dotted "dome" from the design reference: concentric rings of
// dots around the Perak state silhouette, drifting like the homepage particle field.
//
// The dots are baked into a few ring "shells" (offscreen canvases) that rotate at
// different speeds, so a frame costs a handful of drawImage calls instead of
// thousands of per-dot draws. The silhouette is a separate, non-rotating layer.

import { useEffect, useRef } from 'react'

const TAU = Math.PI * 2

// Mainland Perak, normalized to a 0..1 box with latitude flipped so it reads
// north-up on a canvas. Extracted from geoBoundaries MYS ADM1 and simplified
// (Douglas-Peucker, 0.006) — 147 points keep the coastline but stay a small file.
const PERAK_PATH =
  'M0.5576 0.9537L0.5421 0.9438L0.5455 0.9084L0.5343 0.899L0.528 0.8368L0.5343 0.8171L0.5036 0.7954L0.5043 0.762L0.4806 0.7528L0.4798 0.7148L0.4692 0.7028L0.4742 0.6825L0.4526 0.673L0.44 0.6781L0.4296 0.6624L0.452 0.6318L0.4368 0.6012L0.4487 0.5703L0.4293 0.5413L0.4535 0.531L0.4473 0.513L0.4573 0.5125L0.4644 0.4948L0.4598 0.4775L0.479 0.4705L0.4825 0.4419L0.4693 0.416L0.4797 0.4101L0.4961 0.3697L0.4964 0.3329L0.5072 0.3211L0.512 0.2901L0.5232 0.2931L0.5363 0.2644L0.5513 0.2559L0.5791 0.2655L0.6139 0.245L0.6108 0.1872L0.5873 0.1897L0.571 0.1799L0.5849 0.1539L0.5707 0.1428L0.5725 0.1184L0.5888 0.101L0.5855 0.0673L0.5724 0.0538L0.5747 0.03L0.557 0.0253L0.5387 0L0.4964 0.0285L0.4547 0.0259L0.4347 0.0556L0.4039 0.0541L0.3919 0.0769L0.3967 0.0984L0.3448 0.1416L0.3092 0.0843L0.297 0.0867L0.2832 0.068L0.2641 0.0712L0.2748 0.0993L0.2696 0.1244L0.2495 0.143L0.2584 0.1524L0.2549 0.1799L0.2422 0.1934L0.2347 0.1905L0.2124 0.2582L0.2015 0.2702L0.1651 0.2741L0.1632 0.294L0.146 0.3037L0.1322 0.3316L0.0893 0.3775L0.0671 0.3705L0.0697 0.3605L0.0581 0.3536L0.0124 0.3556L0 0.3735L0.036 0.4491L0.0475 0.4428L0.0629 0.4495L0.0535 0.4559L0.0551 0.4711L0.0821 0.4638L0.0832 0.4726L0.0935 0.4726L0.0833 0.4799L0.0905 0.5048L0.1175 0.5028L0.1139 0.5162L0.0978 0.5169L0.0967 0.5378L0.1034 0.558L0.1309 0.5564L0.1064 0.5722L0.0978 0.6031L0.1309 0.6042L0.1163 0.6193L0.1135 0.6569L0.0991 0.6662L0.1032 0.6774L0.0871 0.7171L0.0995 0.7234L0.1127 0.7808L0.1444 0.7813L0.1772 0.8158L0.1771 0.8512L0.1567 0.8514L0.1502 0.8646L0.1615 0.915L0.1823 0.921L0.2566 0.9106L0.2556 0.9274L0.2729 0.9358L0.2669 0.9537L0.2797 0.941L0.2935 0.9395L0.2943 0.9494L0.3077 0.9434L0.3079 0.9625L0.3216 0.9491L0.3269 0.9626L0.3149 0.9596L0.3154 0.9731L0.3359 0.9697L0.3407 0.9575L0.3411 0.9703L0.3498 0.9731L0.3504 0.966L0.3542 0.9747L0.3553 0.9639L0.3574 0.9738L0.3663 0.9717L0.3591 0.9813L0.3692 0.9734L0.376 0.9824L0.3922 0.9777L0.3901 0.9931L0.3985 0.9997L0.432 0.9891L0.426 0.9482L0.4393 0.9403L0.5111 0.9957L0.5374 0.9764L0.5384 0.9548L0.5553 0.9537Z'

// The outline only fills 0.614 of the normalized box, so its own centre is at
// 0.307 horizontally; both centres map to the middle of the drawing.
const PERAK_CENTER_X = 0.307

// Small deterministic PRNG so the pattern is identical on every rebuild.
const createRandom = (seed) => {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 0x100000000
  }
}

// Soft dot sprites, stamped into the shell layers — one arc-free blit per dot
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

const buildLayers = (width, height, dpr, amber, pale) => {
  const random = createRandom(15731)
  const narrow = width < 640
  const centerX = width * (narrow ? 0.5 : 0.6)
  const centerY = height * 0.46
  const shapeHeight = Math.min(width, height) * (narrow ? 0.4 : 0.3)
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

  // The state outline stays put and never rotates; a spinning map reads as a
  // logo, not a place. Its dots are baked into one static layer too.
  const outline = new Path2D(PERAK_PATH)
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
        shapeMiddle + (u - PERAK_CENTER_X) * shapeHeight - 1.35,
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

export default function PerakField() {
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
      field = buildLayers(width, height, dpr, amber, pale)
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
        const angle =
          sparkle.angle + seconds * layerSpeed(sparkle.group) + progress * 0.3 * layerSpeed(sparkle.group)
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

    // Stop the loop once the dome has scrolled out of the hero; the About page
    // continues well past it.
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
  }, [])

  return <canvas aria-hidden="true" className="perak-field" ref={canvasRef} />
}
