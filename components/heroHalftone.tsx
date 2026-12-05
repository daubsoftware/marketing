"use client"

import { useEffect, useRef } from "react"
import { prepare, type Attrs, type IconData } from "@/components/icon"
import { HERO_GLYPHS } from "@/components/icons"
import { heroPhase, heroTime } from "@/lib/heroCycle"
import { THEME_EVENT } from "@/lib/theme"

const STEP = 8
const FIELD = 160

const smooth = (e0: number, e1: number, x: number) => {

  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)))
  return t * t * (3 - 2 * t)

}

const cellNoise = (x: number, y: number) => {

  const v = Math.sin(Math.floor(x / STEP) * 127.1 + Math.floor(y / STEP) * 311.7) * 43758.5453
  return v - Math.floor(v)

}

const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)
const approach = (cur: number, target: number, rate: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-rate * dt))

function shape(tag: string, g: Readonly<Attrs>): Path2D {

  const n = (k: string) => Number(g[k] ?? 0)
  const p = new Path2D()

  if (tag === "path") p.addPath(new Path2D(String(g.d ?? "")))

  // else if (num === 23) return false typa shiii 🙏
  else if (tag === "circle") p.arc(n("cx"), n("cy"), n("r"), 0, Math.PI * 2)
  else if (tag === "ellipse") p.ellipse(n("cx"), n("cy"), n("rx"), n("ry"), 0, 0, Math.PI * 2)
  else if (tag === "rect") p.roundRect(n("x"), n("y"), n("width"), n("height"), n("rx"))
  else if (tag === "line") {

    p.moveTo(n("x1"), n("y1"))
    p.lineTo(n("x2"), n("y2"))

  } else if (tag === "polygon" || tag === "polyline") {

    const pts = String(g.points ?? "").trim().split(/[\s,]+/).map(Number)

    pts.forEach((v, i) => i % 2 === 0 && (i ? p.lineTo(v, pts[i + 1]) : p.moveTo(v, pts[i + 1])))

    if (tag === "polygon") p.closePath()

  }

  return p

}

function glyphField(icon: IconData): Float32Array {

  const { parts } = prepare(icon)
  const c = document.createElement("canvas")

  c.width = c.height = FIELD

  const ctx = c.getContext("2d")!
  const s = FIELD / 32

  ctx.setTransform(s, 0, 0, s, 4 * s, 4 * s)
  ctx.lineCap = "round"
  ctx.lineJoin = "round"
  ctx.fillStyle = ctx.strokeStyle = "#fff"

  const thick = (w: number) => w + 0.6
  const geo = parts.map((p) => ({ ...p, path: shape(p.tag, p.geo) }))
  const fills = new Path2D()

  for (const p of geo) {

    ctx.lineWidth = thick(p.w)

    if (p.role === "line") ctx.stroke(p.path)

    if (p.role === "fill") {

      ctx.fill(p.path)
      ctx.stroke(p.path)
      fills.addPath(p.path)

    }
  }

  ctx.globalCompositeOperation = "destination-out"

  for (const p of geo) if (p.role === "hole") ctx.fill(p.path)

  ctx.save()
  ctx.clip(fills)

  for (const p of geo) {

    if (p.role !== "line") continue

    ctx.lineWidth = thick(p.w) + 0.5
    ctx.stroke(p.path)

  }

  ctx.restore()

  const b = document.createElement("canvas")

  b.width = b.height = FIELD

  const bctx = b.getContext("2d")!

  bctx.filter = `blur(${FIELD * 0.012}px)`
  bctx.drawImage(c, 0, 0)

  const data = bctx.getImageData(0, 0, FIELD, FIELD).data
  const out = new Float32Array(FIELD * FIELD)

  for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + 3] / 255

  return out

}

const sample = (f: Float32Array, u: number, v: number) => {

  const x = Math.floor((u + 0.5) * FIELD)
  const y = Math.floor((v + 0.5) * FIELD)

  return x < 0 || y < 0 || x >= FIELD || y >= FIELD ? 0 : f[y * FIELD + x]

}

export function HeroHalftone({ className }: { className?: string }) {

  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {

    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")

    if (!canvas || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fields = HERO_GLYPHS.map(glyphField)

    let w = 0
    let h = 0
    let dpr = 1
    let ink = ""
    let alpha = 0.88

    const bg = document.createElement("canvas")
    const bgCtx = bg.getContext("2d")!
    const maxR = STEP * 0.44
    const radius = (val: number) => maxR * Math.pow(val, 0.85)

    let zones: [number, number, number, number][] = []
    const QUIET_PAD = 12
    const QUIET_FADE = 72

    const measureZones = () => {

      const c = canvas.getBoundingClientRect()

      zones = [...document.querySelectorAll<HTMLElement>("[data-halftone-quiet]")]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width && r.height)
        .map((r) => [r.left - c.left - QUIET_PAD, r.top - c.top - QUIET_PAD, r.right - c.left + QUIET_PAD, r.bottom - c.top + QUIET_PAD])

    }

    const quietRaw = (x: number, y: number) => {

      let m = 1

      for (const z of zones) {

        const dx = Math.max(z[0] - x, 0, x - z[2])
        const dy = Math.max(z[1] - y, 0, y - z[3])

        if (dx > QUIET_FADE || dy > QUIET_FADE) continue

        m = Math.min(m, smooth(0, QUIET_FADE, Math.sqrt(dx * dx + dy * dy)))

      }

      return m

    }

    const dissolve = (x: number, y: number, f: number) => (f >= 1 ? 1 : cellNoise(x, y) < f ? 0.55 + 0.45 * f : 0)
    const quiet = (x: number, y: number) => dissolve(x, y, quietRaw(x, y))

    const fadeAt = (x: number, y: number) => {

      const span = Math.min(320, h * 0.4)
      return dissolve(x, y, 1 - smooth(h - span, h - 24, y))

    }

    const screenAt = (x: number, y: number) => (0.12 + 0.05 * Math.sin(x * 0.011) * Math.sin(y * 0.014 + 1.2)) * fadeAt(x, y) * quiet(x, y)

    const paintBackground = () => {

      bg.width = canvas.width
      bg.height = canvas.height
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bgCtx.fillStyle = ink
      bgCtx.globalAlpha = alpha
      bgCtx.beginPath()

      for (let y = STEP / 2; y < h; y += STEP) {

        for (let x = STEP / 2; x < w; x += STEP) {

          const r = radius(screenAt(x, y))

          if (r < 0.35) continue

          bgCtx.moveTo(x + r, y)
          bgCtx.arc(x, y, r, 0, Math.PI * 2)

        }
      }

      bgCtx.fill()

    }

    const readTheme = () => {

      const cs = getComputedStyle(canvas)

      ink = cs.color
      alpha = parseFloat(cs.getPropertyValue("--halftone-alpha")) || 0.88

    }

    const resize = () => {

      const r = canvas.getBoundingClientRect()

      w = r.width
      h = r.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      measureZones()
      paintBackground()

    }

    const onTheme = () => {

      readTheme()
      paintBackground()

    }

    const pointer = { x: 0, y: 0, presence: 0, inside: false }
    const lean = { x: 0, y: 0 }
    const LENS = 120

    const draw = (t: number, dt: number) => {

      if (!w || !h) return

      const wide = w >= 1024

      const p = heroPhase(reduced ? 0 : t, fields.length)
      const { from, to } = p
      const k = easeInOut(p.k)

      const S = wide ? Math.min(h * 0.74, w * 0.36) : Math.min(340, w * 0.95)
      const homeX = wide ? w * 0.72 : w * 0.5
      const homeY = wide ? h * 0.52 : h - S * 0.5 - 70

      pointer.presence = approach(pointer.presence, pointer.inside ? 1 : 0, 3, dt)
      const pres = pointer.presence
      lean.x = approach(lean.x, (pointer.x - homeX) * 0.05 * pres, 2, dt)
      lean.y = approach(lean.y, (pointer.y - homeY) * 0.05 * pres, 2, dt)

      const cx = homeX + lean.x
      const cy = homeY + lean.y + (reduced ? 0 : Math.sin(t * 0.8) * 6)
      const ang = reduced ? 0 : Math.sin(t * 0.5) * 0.05
      const scale = S * (1 + (reduced ? 0 : 0.015 * Math.sin(t * 1.1))) * (1 - 0.1 * Math.sin(Math.PI * k))
      const cos = Math.cos(-ang)
      const sin = Math.sin(-ang)

      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, w, h)
      ctx.drawImage(bg, 0, 0, w, h)

      const snap = (v: number, up: boolean) => (up ? Math.ceil(v / STEP) : Math.floor(v / STEP)) * STEP
      const reach = scale * 0.64
      const rects: [number, number, number, number][] = [[cx - reach, cy - reach, cx + reach, cy + reach]]

      if (pres > 0.01) {

        const lens: [number, number, number, number] = [pointer.x - LENS, pointer.y - LENS, pointer.x + LENS, pointer.y + LENS]
        const a = rects[0]
        const overlap = lens[0] < a[2] && lens[2] > a[0] && lens[1] < a[3] && lens[3] > a[1]

        if (overlap) rects[0] = [Math.min(a[0], lens[0]), Math.min(a[1], lens[1]), Math.max(a[2], lens[2]), Math.max(a[3], lens[3])]

        else rects.push(lens)

      }

      const A = fields[from]
      const B = fields[to]

      ctx.fillStyle = ink
      ctx.globalAlpha = alpha
      ctx.beginPath()

      for (const rc of rects) {

        const x0 = Math.max(0, snap(rc[0], false))
        const y0 = Math.max(0, snap(rc[1], false))
        const x1 = Math.min(snap(w, true), snap(rc[2], true))
        const y1 = Math.min(snap(h, true), snap(rc[3], true))

        if (x1 <= x0 || y1 <= y0) continue

        ctx.clearRect(x0, y0, x1 - x0, y1 - y0)

        for (let y = y0 + STEP / 2; y < y1; y += STEP) {

          const dy = y - cy
          const ly = y - pointer.y

          for (let x = x0 + STEP / 2; x < x1; x += STEP) {

            const dx = x - cx
            const u = (dx * cos - dy * sin) / scale
            const v = (dx * sin + dy * cos) / scale
            let g = 0

            if (u > -0.5 && u < 0.5 && v > -0.5 && v < 0.5) {

              g = k === 0 ? sample(A, u, v) : sample(A, u, v) * (1 - k) + sample(B, u, v) * k

            }

            const dist = Math.sqrt(dx * dx + dy * dy) / scale
            const q = quiet(x, y) * fadeAt(x, y)
            const halo = 0.2 * (1 - smooth(0.25, 0.62, dist)) * q

            let val = Math.max(0.94 * g, halo, screenAt(x, y))

            if (pres > 0.01) {

              const lx = x - pointer.x
              const ld = (lx * lx + ly * ly) / (LENS * LENS)

              if (ld < 1) val = Math.min(1, val + 0.4 * pres * q * (1 - smooth(0, 1, Math.sqrt(ld))))

            }

            const r = radius(val)

            if (r < 0.35) continue

            ctx.moveTo(x + r, y)
            ctx.arc(x, y, r, 0, Math.PI * 2)

          }
        }
      }

      ctx.fill()

    }

    readTheme()
    resize()

    document.fonts?.ready.then(() => {

      measureZones()
      paintBackground()

    })

    if (reduced) {

      const still = () => draw(0, 0)
      still()

      const ro = new ResizeObserver(() => {

        resize()
        still()

      })

      ro.observe(canvas)

      const onTheme = () => {

        readTheme()
        paintBackground()
        still()

      }

      window.addEventListener(THEME_EVENT, onTheme)

      return () => {

        ro.disconnect()
        window.removeEventListener(THEME_EVENT, onTheme)

      }
    }

    let raf = 0
    let visible = true
    let last = 0

    const frame = (now: number) => {

      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      draw(heroTime(now), dt)
      raf = visible ? requestAnimationFrame(frame) : 0

    }

    const onMove = (e: PointerEvent) => {

      const r = canvas.getBoundingClientRect()

      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.inside = e.pointerType === "mouse" && pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height

    }

    const onLeave = () => {

      pointer.inside = false

    }

    const io = new IntersectionObserver(([entry]) => {

      visible = entry.isIntersecting

      if (visible && !raf) {

        last = 0
        raf = requestAnimationFrame(frame)

      }
    })

    io.observe(canvas)

    const ro = new ResizeObserver(resize)

    ro.observe(canvas)

    window.addEventListener(THEME_EVENT, onTheme)
    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)

    raf = requestAnimationFrame(frame)

    return () => {

      cancelAnimationFrame(raf)

      io.disconnect()
      ro.disconnect()

      window.removeEventListener(THEME_EVENT, onTheme)
      window.removeEventListener("pointermove", onMove)

      document.documentElement.removeEventListener("pointerleave", onLeave)

    }
  }, [])

  return (
    <div aria-hidden className={className}>
      <canvas ref={canvasRef} className="absolute inset-0 size-full text-ink" />
    </div>
  )
}