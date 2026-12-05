"use client"

import { useEffect, useRef } from "react"
import { THEME_EVENT } from "@/lib/theme"

const STEP = 11
const WAKE = 64
const SETTLE = 1.3
const RAMP = ".:-=+*#%"

const PEAKS = [
  { x: 0.06, h: 0.5, w: 0.13 },
  { x: 0.2, h: 0.62, w: 0.12 },
  { x: 0.37, h: 0.98, w: 0.2 },
  { x: 0.56, h: 0.6, w: 0.13 },
  { x: 0.7, h: 0.7, w: 0.14 },
  { x: 0.87, h: 0.92, w: 0.17 },
  { x: 1.02, h: 0.66, w: 0.12 },
]

const smooth = (e0: number, e1: number, x: number) => {

  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)))
  return t * t * (3 - 2 * t)

}

const noise = (i: number, j: number) => {

  const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
  return v - Math.floor(v)

}

export function FooterHills({ className }: { className?: string }) {

  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {

    const canvas = ref.current
    const ctx = canvas?.getContext("2d")

    if (!canvas || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let w = 0
    let h = 0
    let cols = 0
    let rows = 0
    let ink = ""
    let font = ""
    let alpha = 0.6
    let size = new Float32Array(0)
    let shade = new Float32Array(0)
    let heat = new Float32Array(0)

    const readTheme = () => {

      const cs = getComputedStyle(canvas)
      ink = cs.color
      font = `${STEP + 1}px ${cs.fontFamily}`
      alpha = (parseFloat(cs.getPropertyValue("--halftone-alpha")) || 0.88) * 0.72

    }

    const ridge = (x: number) => {

      const u = x / w
      const spread = w > 700 ? 1 : 1.6
      let top = 0.26 + 0.03 * Math.sin(u * 11) + 0.015 * Math.sin(u * 29)

      for (const p of PEAKS) {

        const k = 1 - Math.min(1, Math.abs(u - p.x) / (p.w * spread))
        top = Math.max(top, p.h * k * (0.85 + 0.15 * k * (2 - k)))

      }

      return Math.min(1, top)

    }

    const layout = () => {

      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / STEP)
      rows = Math.ceil(h / STEP)
      size = new Float32Array(cols * rows)
      heat = new Float32Array(cols * rows)
      shade = new Float32Array(rows)
      for (let j = 0; j < rows; j++) shade[j] = 1 - 0.5 * smooth(h * 0.45, h, j * STEP + STEP / 2)

      for (let i = 0; i < cols; i++) {

        const x = i * STEP + STEP / 2
        const sky = h - ridge(x) * h * 0.95

        for (let j = 0; j < rows; j++) {

          const y = j * STEP + STEP / 2
          const depth = y - sky

          if (depth < 0) continue

          const keep = smooth(-STEP, 3 * STEP, depth)

          if (keep < 1 && noise(i, j) > keep) continue

          size[i * rows + j] = 0.35 + 0.65 * smooth(0, 160, depth)

        }
      }
    }

    const draw = () => {

      if (!w || !h) return

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ink
      ctx.globalAlpha = alpha
      const maxR = STEP * 0.3
      const type: number[] = []

      for (let j = 0; j < rows; j++) {

        ctx.globalAlpha = alpha * shade[j]!
        ctx.beginPath()

        for (let i = 0; i < cols; i++) {

          const c = i * rows + j
          const s = size[c]!

          if (!s) continue

          if (heat[c]! > 0.08) {

            type.push(c)
            continue

          }

          const r = maxR * s

          if (r < 0.4) continue

          const x = i * STEP + STEP / 2
          const y = j * STEP + STEP / 2
          ctx.moveTo(x + r, y)
          ctx.arc(x, y, r, 0, Math.PI * 2)

        }

        ctx.fill()

      }

      if (!type.length) return

      ctx.font = font
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"

      for (const c of type) {

        const i = Math.floor(c / rows)
        const j = c - i * rows
        const k = heat[c]!
        const level = Math.max(0, Math.min(0.999, k * (0.55 + 0.45 * size[c]!) + (noise(j, i) - 0.5) * 0.18))
        ctx.globalAlpha = Math.min(1, (alpha * 1.15 + 0.35 * k) * (0.35 + 0.65 * shade[j]!))
        ctx.fillText(RAMP[Math.floor(level * RAMP.length)]!, i * STEP + STEP / 2, j * STEP + STEP / 2 + 0.5)

      }
    }

    readTheme()
    layout()
    draw()

    const ro = new ResizeObserver(() => {

      layout()
      draw()

    })

    ro.observe(canvas)

    const onTheme = () => {

      readTheme()
      draw()

    }

    window.addEventListener(THEME_EVENT, onTheme)

    if (reduced) {

      return () => {

        ro.disconnect()
        window.removeEventListener(THEME_EVENT, onTheme)

      }
    }

    let raf = 0
    let last = 0
    let prev: { x: number, y: number } | null = null

    const stamp = (px: number, py: number) => {

      const i0 = Math.max(0, Math.floor((px - WAKE) / STEP))
      const i1 = Math.min(cols - 1, Math.floor((px + WAKE) / STEP))
      const j0 = Math.max(0, Math.floor((py - WAKE) / STEP))
      const j1 = Math.min(rows - 1, Math.floor((py + WAKE) / STEP))

      for (let i = i0; i <= i1; i++) {

        for (let j = j0; j <= j1; j++) {

          const c = i * rows + j

          if (!size[c]) continue

          const d = Math.hypot(i * STEP + STEP / 2 - px, j * STEP + STEP / 2 - py) / WAKE

          if (d >= 1) continue

          const k = 1 - smooth(0.15, 1, d)

          if (k > heat[c]!) heat[c] = k

        }
      }
    }

    const frame = (now: number) => {

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      const fade = Math.exp(-dt * SETTLE)
      let warm = false

      for (let c = 0; c < heat.length; c++) {

        if (!heat[c]) continue

        heat[c]! *= fade

        if (heat[c]! < 0.02) heat[c] = 0

        else warm = true

      }

      draw()
      raf = warm ? requestAnimationFrame(frame) : 0

      if (!raf) last = 0

    }

    const onMove = (e: PointerEvent) => {

      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const over = x >= -WAKE && x <= r.width + WAKE && y >= -WAKE && y <= r.height + WAKE

      if (!over) {

        prev = null
        return

      }

      const from = prev ?? { x, y }
      const n = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (STEP / 2)))
      for (let s = 1; s <= n; s++) stamp(from.x + ((x - from.x) * s) / n, from.y + ((y - from.y) * s) / n)
      prev = { x, y }

      if (!raf) raf = requestAnimationFrame(frame)

    }

    const onLeave = () => (prev = null)

    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)

    return () => {

      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener(THEME_EVENT, onTheme)
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)

    }
  }, [])

  return (
    <div aria-hidden className={className}>
      <canvas ref={ref} className="absolute inset-0 size-full font-mono text-ink" />
    </div>
  )
}