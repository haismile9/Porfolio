'use client'

import { useEffect, useRef } from 'react'
import { watchTilt } from './tilt'

const AREA_PER_FLAKE = 13000 // px² per flake
const MAX_FLAKES = 130
const MAX_LEAN = 1.2 // sideways speed relative to falling speed at full tilt (~50°)

// Falling snow that fills its canvas and leans with the tilt.
// Render it before the content it decorates, so flakes pass behind the text.
export function NoelSnow({ color, className = '' }: { color: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let targetTilt = 0
    let tilt = 0

    // Positions are 0..1 so they survive a resize
    const flakes = Array.from({ length: MAX_FLAKES }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: 1.2 + Math.random() * 2.2,
      speed: 25 + Math.random() * 45,
      phase: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      // Capped so flakes don't jump after the tab was in the background
      const elapsed = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      if (!width || !height) return // hidden, e.g. the sidebar on small screens

      tilt += (targetTilt - tilt) * Math.min(1, elapsed * 3)
      const count = Math.min(MAX_FLAKES, Math.round((width * height) / AREA_PER_FLAKE))
      context.clearRect(0, 0, width, height)
      context.fillStyle = color
      context.beginPath()
      for (const flake of flakes.slice(0, count)) {
        const fall = flake.speed * elapsed
        flake.y += fall / height
        flake.x += (fall * tilt * MAX_LEAN) / width
        if (flake.y > 1.02) {
          flake.y = -0.02
          flake.x = Math.random()
        }
        // Leaning flakes leave on one side and come back on the other
        if (flake.x > 1.05) flake.x = -0.05
        else if (flake.x < -0.05) flake.x = 1.05
        const x = flake.x * width + Math.sin(now / 1800 + flake.phase) * 10
        const y = flake.y * height
        context.moveTo(x + flake.radius, y)
        context.arc(x, y, flake.radius, 0, Math.PI * 2)
      }
      context.fill()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const stopWatching = watchTilt((value) => {
      targetTilt = value
    })
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      stopWatching()
    }
  }, [color])

  return <canvas ref={canvasRef} aria-hidden="true" className={`noel-only pointer-events-none fixed ${className}`} />
}
