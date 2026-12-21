'use client'

import { useEffect, useRef } from 'react'
import { asciiPortrait } from '@/data/asciiPortrait'

// Animated halftone portrait from Kai's portfolio: dots sized by brightness on a square grid.
// Brightness doubles as a depth map, so bright areas shift more than dark ones with the pointer.
const SAMPLE_COLS = asciiPortrait.cols
const SAMPLE_ROWS = asciiPortrait.rows.length
const COLS = 120
const INK = '#161616'

function readBrightness() {
  const { rows, ramp } = asciiPortrait
  return Float32Array.from({ length: SAMPLE_COLS * SAMPLE_ROWS }, (_, i) => {
    const char = rows[Math.floor(i / SAMPLE_COLS)][i % SAMPLE_COLS]
    return Math.max(0, ramp.indexOf(char)) / (ramp.length - 1)
  })
}

// Bilinear sample, u and v in 0..1
function sample(source: Float32Array, u: number, v: number) {
  const x = u * (SAMPLE_COLS - 1)
  const y = v * (SAMPLE_ROWS - 1)
  if (x < 0 || y < 0 || x > SAMPLE_COLS - 1 || y > SAMPLE_ROWS - 1) return 0
  const x0 = Math.floor(x)
  const y0 = Math.floor(y)
  const x1 = Math.min(SAMPLE_COLS - 1, x0 + 1)
  const y1 = Math.min(SAMPLE_ROWS - 1, y0 + 1)
  const fx = x - x0
  const fy = y - y0
  const top = source[y0 * SAMPLE_COLS + x0] * (1 - fx) + source[y0 * SAMPLE_COLS + x1] * fx
  const bottom = source[y1 * SAMPLE_COLS + x0] * (1 - fx) + source[y1 * SAMPLE_COLS + x1] * fx
  return top * (1 - fy) + bottom * fy
}

export function AsciiPortrait({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0, y: 0 }
    const eased = { x: 0, y: 0 }
    const source = readBrightness()
    let width = 0
    let height = 0
    let visible = false
    let frame = 0
    let last = 0
    let start = 0

    const draw = (now: number) => {
      // Nothing to draw before the first layout
      if (!width) return
      if (!start) start = now
      const t = (now - start) / 1000
      const reveal = reduceMotion ? 2 : t * 0.7
      const scan = ((t * 0.2) % 1.4) - 0.1
      const targetX = reduceMotion ? 0 : pointer.x + Math.sin(t * 0.6) * 0.35
      const targetY = reduceMotion ? 0 : pointer.y * 0.6 + Math.cos(t * 0.45) * 0.2
      eased.x += (targetX - eased.x) * 0.12
      eased.y += (targetY - eased.y) * 0.12

      const pitch = width / COLS
      const rows = Math.floor(height / pitch)
      context.clearRect(0, 0, width, height)
      context.fillStyle = INK
      context.beginPath()
      for (let j = 0; j < rows; j++) {
        const v = (j + 0.5) / rows
        if (v > reveal) break
        for (let i = 0; i < COLS; i++) {
          const u = (i + 0.5) / COLS
          let level = sample(source, u, v)
          for (let k = 0; k < 2; k++) {
            level = sample(source, u - eased.x * (level - 0.45) * 0.05, v - eased.y * (level - 0.45) * 0.03)
          }
          if (!reduceMotion) {
            if (Math.abs(v - scan) < 0.02) level = Math.min(1, level * 1.25 + 0.05)
            if (v > reveal - 0.1) level *= Math.random() // dots grow in at the reveal edge
            else level *= 1 + (Math.random() - 0.5) * 0.08 // subtle shimmer
          }
          if (level < 0.07) continue
          const radius = pitch * 0.54 * Math.sqrt(Math.min(1, level))
          const x = (i + 0.5) * pitch
          const y = (j + 0.5) * pitch
          context.moveTo(x + radius, y)
          context.arc(x, y, radius, 0, Math.PI * 2)
        }
      }
      context.fill()
    }

    const loop = (now: number) => {
      if (visible && now - last > 55) {
        last = now
        draw(now)
      }
      frame = requestAnimationFrame(loop)
    }

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (reduceMotion) draw(performance.now())
    }

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    visibilityObserver.observe(canvas)

    if (!reduceMotion) frame = requestAnimationFrame(loop)
    if (!reduceMotion) window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Manga-style portrait drawn with dots"
      className={`aspect-[736/953] w-[300px] max-w-full cursor-crosshair ${className}`}
    />
  )
}
