// PerakField.jsx — the dotted "dome" from the design reference: concentric rings of
// dots around the Perak state silhouette. It is a static drawing (one paint per
// resize) so it costs nothing while the reader scrolls.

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

// Small deterministic PRNG so the pattern is identical on every repaint.
const createRandom = (seed) => {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 0x100000000
  }
}

const paint = (context, width, height) => {
  const random = createRandom(15731)
  const narrow = width < 640
  const centerX = width * (narrow ? 0.5 : 0.6)
  const centerY = height * 0.46
  const shapeHeight = Math.min(width, height) * (narrow ? 0.4 : 0.3)
  const innerRadius = shapeHeight * 0.56
  const outerRadius = Math.hypot(width, height) * 0.44

  // Warm halo so the silhouette sits in light instead of on flat black.
  const halo = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, innerRadius * 2.1)
  halo.addColorStop(0, 'rgba(232, 168, 72, 0.34)')
  halo.addColorStop(0.35, 'rgba(205, 136, 42, 0.12)')
  halo.addColorStop(1, 'rgba(205, 136, 42, 0)')
  context.fillStyle = halo
  context.fillRect(0, 0, width, height)

  // Concentric shells of rings: a few tight rings, then a gap, so the dome reads
  // as banded like the reference instead of one flat disc of noise. Rings drift
  // into six spiral arms and are pushed around by a wobble, which stops the
  // pattern from looking like a radar target.
  const shells = 8
  const step = narrow ? 5 : 6
  for (let shell = 0; shell < shells; shell++) {
    const from = innerRadius + ((outerRadius - innerRadius) * shell) / shells
    const to = innerRadius + ((outerRadius - innerRadius) * (shell + 0.78)) / shells
    for (let radius = from; radius < to; radius += step) {
      const depth = (radius - innerRadius) / (outerRadius - innerRadius)
      const count = Math.floor((TAU * radius) / (narrow ? 5 : 6))
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * TAU + random() * 0.012
        const arm = 0.5 + 0.5 * Math.sin(angle * 6 - radius * 0.014)
        if (random() > 0.74 + arm * 0.26) continue
        const wobble = Math.sin(angle * 6 + radius * 0.03) * (1 + depth * 3)
        const distance = radius + wobble + (random() - 0.5) * 1.2
        const x = centerX + Math.cos(angle) * distance
        const y = centerY + Math.sin(angle) * distance * 0.97
        const alpha = (0.95 - depth * 0.6) * (0.45 + random() * 0.55)
        context.fillStyle =
          random() < 0.06
            ? `rgba(255, 241, 214, ${alpha})`
            : `rgba(238, 174, 78, ${alpha})`
        context.beginPath()
        context.arc(x, y, (0.45 + random() * 0.85) * (1 - depth * 0.25), 0, TAU)
        context.fill()
      }
    }
  }

  // Soft fill under the state dots so the silhouette holds its shape at a glance.
  context.save()
  context.translate(centerX, centerY)
  context.scale(shapeHeight, shapeHeight)
  context.translate(-PERAK_CENTER_X, -0.5)
  context.fillStyle = 'rgba(240, 186, 104, 0.16)'
  context.fill(new Path2D(PERAK_PATH))
  context.restore()

  // Fill the state outline with a dot grid. isPointInPath reads the normalized
  // coordinates directly, so sample under an identity transform first and draw
  // the hits afterwards in CSS pixels.
  const outline = new Path2D(PERAK_PATH)
  const spacing = 2.2 / shapeHeight
  const dots = []
  context.save()
  context.setTransform(1, 0, 0, 1, 0, 0)
  for (let u = 0; u <= 1; u += spacing) {
    for (let v = 0; v <= 1; v += spacing) {
      if (!context.isPointInPath(outline, u, v)) continue
      dots.push([
        centerX + (u - PERAK_CENTER_X) * shapeHeight,
        centerY + (v - 0.5) * shapeHeight,
      ])
    }
  }
  context.restore()

  for (const [x, y] of dots) {
    context.fillStyle = `rgba(255, 236, 203, ${0.6 + random() * 0.4})`
    context.beginPath()
    context.arc(x, y, 0.8, 0, TAU)
    context.fill()
  }
}

export default function PerakField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let frameId = 0

    const draw = () => {
      frameId = 0
      const bounds = canvas.getBoundingClientRect()
      const width = bounds.width
      const height = bounds.height
      if (!width || !height) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, width, height)
      paint(context, width, height)
    }

    const schedule = () => {
      if (!frameId) frameId = window.requestAnimationFrame(draw)
    }

    schedule()
    const observer = new ResizeObserver(schedule)
    observer.observe(canvas)

    return () => {
      observer.disconnect()
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return <canvas aria-hidden="true" className="perak-field" ref={canvasRef} />
}
