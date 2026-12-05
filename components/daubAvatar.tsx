"use client"

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import { AVATAR_EYES, AVATAR_SHAPES, DAUB_PRESETS } from "@daubs/shared"
import { cx } from "@/components/ui"

const PRESET_COLOR = new Map(DAUB_PRESETS.map((d) => [d.id, d.color]))
const PRESET_TEMPER = new Map<string, string>(DAUB_PRESETS.map((d) => [d.id, d.expression]))

export const DAUB_SHAPES = AVATAR_SHAPES
export const DAUB_EYES = AVATAR_EYES
export type DaubShape = (typeof DAUB_SHAPES)[number]
export type DaubEyes = (typeof DAUB_EYES)[number]

export type DaubMood =
  | "idle"
  | "listening"
  | "thinking"
  | "searching"
  | "browsing"
  | "reading"
  | "calculating"
  | "coding"
  | "asking"
  | "writing"
  | "happy"
  | "oops"

type Sub = { read: (t: number) => void, write: (t: number) => void }
const subscribers = new Set<Sub>()
let raf = 0

function loop(now: number) {

  const t = now / 1000
  for (const s of subscribers) s.read(t)
  for (const s of subscribers) s.write(t)
  raf = subscribers.size ? requestAnimationFrame(loop) : 0

}

function subscribe(sub: Sub) {

  subscribers.add(sub)

  if (!raf) raf = requestAnimationFrame(loop)

  return () => {

    subscribers.delete(sub)

  }
}

const pointer = { x: 0, y: 0, at: -Infinity, inside: false, touch: false }
let pointerBound = false
let activeAt = -Infinity

function bindPointer() {

  if (pointerBound) return

  pointerBound = true
  activeAt = performance.now() / 1000

  const seen = (e: PointerEvent) => {

    pointer.x = e.clientX
    pointer.y = e.clientY
    pointer.at = activeAt = performance.now() / 1000
    pointer.inside = true
    pointer.touch = e.pointerType !== "mouse"

  }

  const active = () => (activeAt = performance.now() / 1000)
  window.addEventListener("pointermove", seen, { passive: true })
  window.addEventListener("pointerdown", seen, { passive: true })
  window.addEventListener("keydown", active, { passive: true })
  window.addEventListener("wheel", active, { passive: true })
  document.documentElement.addEventListener("pointerleave", () => (pointer.inside = false))
  window.addEventListener("blur", () => (pointer.inside = false))

}

const watchingPointer = (t: number) => pointer.inside && (!pointer.touch || t - pointer.at < 2)

const GAZE_X = 6.5
const GAZE_Y = 4.5
const GAZE_NEAR = 120
const DOZE_AFTER = 75

const C = 50
const R = 31
const POINTS = 72
const MORPH = 0.45

function hash(s: string) {

  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return ((h >>> 0) % 1000) / 1000

}

const noise = (n: number) => {

  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)

}

export const defaultEyes = (key: string): DaubEyes => DAUB_EYES[Math.floor(hash(key + ":e") * DAUB_EYES.length)]!

export function silhouette(shape: DaubShape, a: number, rot: number) {

  switch (shape) {
    case "star":
      return 1 + 0.2 * Math.sin(5 * a + rot)
    case "clover":
      return 1 + 0.17 * Math.sin(4 * a + rot)
    case "flower":
      return 1 + 0.12 * Math.sin(6 * a + rot)
    case "blob":
      return 1 + 0.08 * Math.sin(3 * a + rot) + 0.03 * Math.sin(2 * a - rot)
    case "splash": {

      const s = (Math.sin(8 * a + rot) + 1) / 2
      return 0.94 + 0.34 * Math.pow(s, 5)

    }
    case "drop": {

      const up = Math.max(0, -Math.sin(a))
      return 0.93 + 0.36 * Math.pow(up, 7) - 0.03 * Math.sin(a)

    }
  }
}

function radius(shape: DaubShape, a: number, t: number, seed: number) {

  const rot = seed * 6.28 + 0.07 * Math.sin(t * 0.7 + seed * 9)

  const wobble =
    0.045 * Math.sin(3 * a + t * 1.1 + seed * 5) +
    0.03 * Math.sin(7 * a - t * 1.6 + seed * 3) +
    0.025 * Math.sin(t * 1.8 + seed * 7)

  return R * (silhouette(shape, a, rot) + wobble)

}

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)

function splatPath(from: DaubShape, to: DaubShape, k: number, t: number, seed: number) {

  const pts: [number, number][] = []

  for (let i = 0; i < POINTS; i++) {

    const a = (i / POINTS) * Math.PI * 2
    const r = k >= 1 ? radius(to, a, t, seed) : radius(from, a, t, seed) * (1 - k) + radius(to, a, t, seed) * k
    pts.push([C + r * Math.cos(a), C + r * Math.sin(a)])

  }

  let d = `M${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`

  for (let i = 0; i < POINTS; i++) {

    const p0 = pts[(i - 1 + POINTS) % POINTS]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % POINTS]
    const p3 = pts[(i + 2) % POINTS]
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(2)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(2)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(2)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`

  }

  return d + "Z"

}

const PAPER = "oklch(99.4% 0 0)"
const INK = "oklch(15.3% 0.005 248.2)"
const SWEAT = "oklch(80% 0.09 230)"

function shade(color: string, amt: number) {

  return `color-mix(in oklch, ${color}, ${amt < 0 ? INK : PAPER} ${Math.round(Math.abs(amt) * 100)}%)`

}

interface Pose {
  lx: number
  ly: number
  lock: number
  open: number
  scale: number
  lid: number
  tilt: number
  cheek: number
  head: number
  hop: number
  squash: number
  winkL: number
  winkR: number
  energy: number
}

type PoseBits = Partial<Pose>
const KEYS = ["lx", "ly", "lock", "open", "scale", "lid", "tilt", "cheek", "head", "hop", "squash", "winkL", "winkR", "energy"] as const
const REST: Pose = { lx: 0, ly: 0, lock: 0, open: 1, scale: 1, lid: 0, tilt: 0, cheek: 0, head: 0, hop: 0, squash: 1, winkL: 0, winkR: 0, energy: 1 }
const FAST = new Set<keyof Pose>(["hop", "squash"])

const mix = (into: Pose, bits: PoseBits, w = 1) => {

  for (const k of KEYS) {

    const v = bits[k]

    if (v !== undefined) into[k] += (v - into[k]) * w

  }
}

const env = (p: number, edge = 0.18) => Math.max(0, Math.min(1, p / edge, (1 - p) / edge))
const bounce = (p: number, n: number, h: number) => -h * Math.abs(Math.sin(p * Math.PI * n)) * (1 - p)
const wink = (side: number, v: number): PoseBits => (side > 0 ? { winkR: v } : { winkL: v })

type Quirk = { len: number, edge?: number, pose: (p: number, side: number) => PoseBits }

const QUIRKS = {
  tilt: { len: 1.8, pose: (_p, s) => ({ head: 9 * s, open: 1.08, lx: 2 * s, lock: 0.4 }) },
  peek: { len: 1.5, edge: 0.12, pose: (_p, s) => ({ lx: 6 * s, ly: -1, lock: 1 }) },
  wonder: { len: 1.8, pose: () => ({ scale: 1.15, open: 1.1, ly: -2.5, lock: 0.7 }) },
  wink: { len: 0.75, edge: 0.3, pose: (_p, s) => ({ ...wink(s, 1), cheek: 0.4 }) },
  hop: { len: 0.95, edge: 0.05, pose: (p) => ({ hop: bounce(p, 2, 4.5), squash: 1 + 0.07 * Math.sin(p * Math.PI * 4) * (1 - p), cheek: 0.55 }) },
  squish: { len: 0.8, edge: 0.25, pose: (p) => ({ squash: 1 - 0.11 * Math.sin(p * Math.PI), cheek: 0.7 }) },
  smile: { len: 1.9, edge: 0.15, pose: () => ({ cheek: 0.9 }) },
  squint: { len: 1.6, pose: (_p, s) => ({ lid: 0.45, tilt: -0.45, lx: 3 * s, lock: 0.5 }) },
  nod: { len: 1, edge: 0.1, pose: (p) => ({ hop: 1.8 * Math.abs(Math.sin(p * Math.PI * 2)) * (1 - p), ly: 1.5, lock: 0.4 }) },
  rest: { len: 3, edge: 0.22, pose: () => ({ lid: 0.92, cheek: 0.25, energy: 0.6 }) },
  dart: { len: 1.4, edge: 0.06, pose: (p, s) => ({ lx: s * (p < 0.33 ? 5.5 : p < 0.66 ? -5 : 4), ly: p < 0.5 ? -1 : 1.5, lock: 1 }) },
  lookup: { len: 1.9, pose: (_p, s) => ({ ly: -4.2, lx: 1.5 * s, lock: 1, scale: 1.06 }) },
  sideeye: { len: 1.9, edge: 0.12, pose: (_p, s) => ({ lx: 6.2 * s, ly: 0.5, lid: 0.42, tilt: -0.1, lock: 1 }) },
  smirk: { len: 1.4, pose: (_p, s) => ({ ...wink(s, 0.45), cheek: 0.3, head: -4 * s }) },
  startle: { len: 0.9, edge: 0.08, pose: (p) => ({ scale: 1.16, open: 1.15, lid: 0, hop: bounce(p, 1, 3), lock: 0.8 }) },
} satisfies Record<string, Quirk>

type QuirkId = keyof typeof QUIRKS

interface Temper {
  base: PoseBits
  blink: [number, number]
  blinkLen: number
  speed: number
  glance: number
  quirks: QuirkId[]
  every: [number, number]
  poke: QuirkId[]
}

const TEMPERS: Record<string, Temper> = {
  curious: { base: { scale: 1.03 }, blink: [2.5, 3], blinkLen: 0.17, speed: 1, glance: 1.2, quirks: ["tilt", "peek", "wonder", "lookup"], every: [5, 7], poke: ["tilt", "wonder"] },
  playful: { base: {}, blink: [2, 2.5], blinkLen: 0.15, speed: 1.25, glance: 1.4, quirks: ["wink", "hop", "squish", "peek"], every: [4, 5], poke: ["hop", "wink", "squish"] },
  cheerful: { base: { cheek: 0.18 }, blink: [2.5, 3], blinkLen: 0.17, speed: 1.1, glance: 1, quirks: ["smile", "hop", "smile", "tilt"], every: [4.5, 5], poke: ["hop", "smile"] },
  focused: { base: { lid: 0.2, tilt: -0.22 }, blink: [4, 3.5], blinkLen: 0.15, speed: 0.85, glance: 0.5, quirks: ["squint", "nod", "dart"], every: [8, 8], poke: ["nod", "squint"] },
  zen: { base: { lid: 0.3, tilt: 0.12, cheek: 0.12 }, blink: [5, 4], blinkLen: 0.34, speed: 0.6, glance: 0.4, quirks: ["rest", "smile", "rest"], every: [7, 7], poke: ["smile", "rest"] },
  observant: { base: { lid: 0.08, scale: 1.02 }, blink: [3, 3], blinkLen: 0.14, speed: 1.15, glance: 1.6, quirks: ["dart", "squint", "peek", "dart"], every: [3.5, 4.5], poke: ["dart", "squint"] },
  wonder: { base: { scale: 1.08, open: 1.05 }, blink: [3, 3], blinkLen: 0.2, speed: 0.9, glance: 1, quirks: ["wonder", "lookup", "smile"], every: [5, 6], poke: ["wonder", "smile"] },
  cheeky: { base: { lid: 0.12, tilt: -0.08 }, blink: [2.5, 2.5], blinkLen: 0.16, speed: 1.1, glance: 1.2, quirks: ["sideeye", "wink", "smirk", "sideeye"], every: [4.5, 5], poke: ["wink", "smirk", "sideeye"] },
}

const DEFAULT_TEMPER = "curious"

type Fx = "think" | "sparkle" | "sweat" | "zzz"
const FX: Fx[] = ["think", "sparkle", "sweat", "zzz"]
const MOOD_FX: Partial<Record<DaubMood | "sleepy", Fx>> = { thinking: "think", happy: "sparkle", oops: "sweat", sleepy: "zzz" }

function moodPose(m: DaubMood | "sleepy", t: number, e: number): PoseBits {

  switch (m) {
    case "idle":
      return {}
    case "listening":
      return { lx: 0.5, ly: 3.6, lock: 0.75, open: 1.06, scale: 1.04, head: 3 * Math.sin(t * 0.8) }
    case "thinking": {

      const s = Math.sin(t * 0.9 + 0.6) > 0 ? 1 : -1
      return { lx: 4.6 * s, ly: -3.8, lock: 1, lid: 0.22, tilt: 0.35, head: 5 * s, energy: 0.8 }

    }
    case "searching":
      return { lx: 5.6 * Math.sin(t * 4.2), ly: -0.6 + 0.9 * Math.sin(t * 1.3), lock: 1, scale: 1.08, open: 1.05, energy: 1.4 }
    case "browsing": {

      const n = Math.floor(t / 0.75)
      return { lx: (noise(n) * 2 - 1) * 5.5, ly: (noise(n + 0.5) * 2 - 1) * 3.4, lock: 1, lid: 0.08, scale: 1.05, energy: 1.2 }

    }
    case "reading": {

      const p = (t % 1.7) / 1.7
      const line = Math.floor(t / 1.7) % 4
      return { lx: p < 0.85 ? -4.5 + 9 * (p / 0.85) : 4.5 - 9 * ((p - 0.85) / 0.15), ly: -1.8 + line * 1.3, lock: 1, lid: 0.24 }

    }
    case "calculating":
      return { lx: -3.8 + 0.9 * Math.sin(t * 11), ly: -3.4, lock: 1, lid: 0.34, tilt: -0.4, head: -4, energy: 1.1 }
    case "coding":
      return { lx: 2.6 * Math.sin(t * 2.1), ly: 3.2, lock: 1, lid: 0.42, tilt: -0.5, hop: -0.6 * Math.abs(Math.sin(t * 9)), energy: 1.3 }
    case "asking":
      return { lx: 6, ly: 0.4, lock: 1, open: 1.08, head: 7, hop: -1.3 * Math.pow(Math.max(0, Math.sin(t * 2.6)), 6) }
    case "writing": {

      const p = (t * 0.55) % 1
      return { lx: -3.2 + 6.4 * p, ly: 2.6, lock: 0.85, cheek: 0.14, hop: -0.45 * Math.abs(Math.sin(t * 5)) }

    }
    case "happy":
      return { cheek: 0.95, scale: 1.04, lock: 0.3, lid: 0, tilt: 0, hop: -4 * Math.abs(Math.sin(e * 8)) * Math.exp(-e * 2.2), energy: 1.6 }
    case "oops":
      return { lx: 0, ly: 2.2, lock: 1, tilt: 0.75, lid: e < 0.3 ? 0 : 0.22, scale: e < 0.3 ? 1.15 : 0.96, head: -5, squash: e < 0.3 ? 0.94 : 1 }
    case "sleepy":
      return { lid: 0.64 + 0.14 * Math.sin(t * 0.7), tilt: 0.2, ly: 2, lock: 0.9, head: 5, cheek: 0, energy: 0.45 }
  }
}

const EYE_Y = 53
const EYE_L = 41.5
const EYE_R = 58

type EyeKind = "oval" | "round" | "happy" | "sparkle"

function Eye({ kind, x }: { kind: EyeKind, x: number }) {

  if (kind === "happy")
    return (
      <path
        d={`M${x - 4.6},${EYE_Y + 2} Q${x},${EYE_Y - 5} ${x + 4.6},${EYE_Y + 2}`}
        fill="none"
        stroke={INK}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
    )

  if (kind === "round")
    return (
      <>
        <circle cx={x} cy={EYE_Y} r={5.2} fill={INK} />
        <circle cx={x - 1.6} cy={EYE_Y - 1.9} r={1.6} fill={PAPER} />
      </>
    )

  if (kind === "sparkle")
    return (
      <>
        <circle cx={x} cy={EYE_Y} r={6} fill={INK} />
        <circle cx={x - 1.9} cy={EYE_Y - 2.2} r={2.1} fill={PAPER} />
        <circle cx={x + 2} cy={EYE_Y + 1.9} r={0.95} fill={PAPER} />
      </>
    )

  return <ellipse cx={x} cy={EYE_Y} rx={4.4} ry={6} fill={INK} />

}

function eyeLook(kind: DaubEyes): { l: EyeKind, r: EyeKind, lid: number } {

  switch (kind) {
    case "wink":
      return { l: "oval", r: "happy", lid: 0 }
    case "sleepy":
      return { l: "oval", r: "oval", lid: 0.42 }
    default:
      return { l: kind, r: kind, lid: 0 }
  }
}

function lidClip(x: number, inner: 1 | -1, lid: number, tilt: number, cheek: number) {

  const top = EYE_Y - 7 + lid * 11.5
  const k = 4.2 * Math.min(1, lid * 3) * tilt
  const yIn = top - k
  const yOut = top + k
  const edge = EYE_Y + 10 - cheek * 6
  const ctrl = EYE_Y + 10 - cheek * 15
  const xIn = x + inner * 9.5
  const xOut = x - inner * 9.5
  const f = (n: number) => n.toFixed(2)
  return `M${f(xOut)},${f(yOut)}L${f(xIn)},${f(yIn)}L${f(xIn)},${f(edge)}Q${f(x)},${f(ctrl)} ${f(xOut)},${f(edge)}Z`

}

const eyeTransform = (x: number, s: number, sy: number) =>
  `translate(${x} ${EYE_Y}) scale(${s.toFixed(3)} ${(s * sy).toFixed(3)}) translate(${-x} ${-EYE_Y})`

const STAR = "M0,-5Q0.9,-0.9 5,0Q0.9,0.9 0,5Q-0.9,0.9 -5,0Q-0.9,-0.9 0,-5Z"
const DROP = "M0,-5C2.4,-1.6 3.6,0.8 3.6,2.4A3.6,3.6 0 0 1 -3.6,2.4C-3.6,0.8 -2.4,-1.6 0,-5Z"
const ZED = "M-2.6,-2.6H2.6L-2.6,2.6H2.6"

export function DaubAvatar({
  id,
  color: colorProp,
  size = 32,
  seed: seedKey,
  shape: shapeProp,
  eyes: eyesProp,
  mood = "idle",
  temperament,
  follow = true,
  className,
}: {
  id?: string
  color?: string
  size?: number
  seed?: string
  shape?: DaubShape
  eyes?: DaubEyes
  mood?: DaubMood
  temperament?: string
  follow?: boolean
  className?: string
}) {

  const key = seedKey ?? id ?? "daub"
  const color = colorProp ?? (id && PRESET_COLOR.get(id)) ?? "oklch(63.4% 0.005 106)"
  const seed = hash(key)
  const shape = shapeProp ?? DAUB_SHAPES[Math.floor(hash(key + ":s") * DAUB_SHAPES.length)]
  const eyes = eyesProp ?? defaultEyes(key)
  const temperName = temperament ?? (id && PRESET_TEMPER.get(id)) ?? DEFAULT_TEMPER
  const temper = TEMPERS[temperName] ?? TEMPERS[DEFAULT_TEMPER]!
  const look = eyeLook(eyes)
  const props = size >= 26

  const gid = useId()
  const svg = useRef<SVGSVGElement>(null)
  const body = useRef<SVGPathElement>(null)
  const whole = useRef<SVGGElement>(null)
  const face = useRef<SVGGElement>(null)
  const eyeL = useRef<SVGGElement>(null)
  const eyeR = useRef<SVGGElement>(null)
  const clipL = useRef<SVGPathElement>(null)
  const clipR = useRef<SVGPathElement>(null)
  const fx = useRef<Partial<Record<Fx, SVGGElement | null>>>({})

  const live = useRef({
    from: shape,
    to: shape,
    start: -1,
    blinkNow: false,
    mood: mood as DaubMood,
    moodAt: -1,
    temper,
    lidBias: look.lid,
    quirk: null as { q: Quirk, at: number, side: number } | null,
    pending: null as QuirkId | null,
    still: null as null | (() => void),
    follow,
  })

  const [initialD] = useState(() => splatPath(shape, shape, 1, 0, seed))

  const [initialClip] = useState(() => {

    const p = { ...REST }
    mix(p, temper.base)
    const lid = Math.min(0.95, p.lid + look.lid * (1 - p.lid))
    return { l: lidClip(EYE_L, 1, lid, p.tilt, p.cheek), r: lidClip(EYE_R, -1, lid, p.tilt, p.cheek) }

  })

  useEffect(() => {

    const m = live.current

    if (m.to === shape) return

    m.from = m.to
    m.to = shape
    m.start = -1

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

      m.from = shape
      body.current?.setAttribute("d", splatPath(shape, shape, 1, 0, seed))

    }
  }, [shape, seed])

  const firstEyes = useRef(true)

  useEffect(() => {

    live.current.lidBias = look.lid

    if (firstEyes.current) {

      firstEyes.current = false
      return

    }

    live.current.blinkNow = true
    live.current.still?.()

  }, [eyes, look.lid])

  useEffect(() => {

    const m = live.current

    if (m.mood === mood) return

    m.mood = mood
    m.moodAt = -1
    m.quirk = null
    m.still?.()

  }, [mood])

  useEffect(() => {

    live.current.follow = follow

  }, [follow])

  const firstTemper = useRef(true)

  useEffect(() => {

    const m = live.current
    m.temper = temper

    if (firstTemper.current) {

      firstTemper.current = false
      return

    }

    m.pending = temper.poke[0] ?? null
    m.still?.()

  }, [temper])

  useEffect(() => {

    const m = live.current
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const cur: Pose = { ...REST }
    const fxw: Record<Fx, number> = { think: 0, sparkle: 0, sweat: 0, zzz: 0 }
    let phase = 0
    let last = 0
    let nextBlink = 0
    let blinkStart = -1
    let doubleBlink = false
    let nextQuirk = 0
    let wasDozing = false
    let hoverAt = -1
    let center: { x: number, y: number, r: number } | null = null
    let gx = 0
    let gy = 0

    const read = (t: number) => {

      center = null

      if (!watchingPointer(t) || !svg.current) return

      const r = svg.current.getBoundingClientRect()

      if (r.width) center = { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }

    }

    const frame = (t: number, still: boolean) => {

      const dt = still || !last ? 0 : Math.min(0.1, t - last)
      last = t
      const T = m.temper

      if (m.moodAt < 0) m.moodAt = t

      const e = t - m.moodAt

      const dozing = !still && m.mood === "idle" && t - activeAt > DOZE_AFTER

      if (wasDozing && !dozing) m.pending = "startle"

      wasDozing = dozing
      const mood = dozing ? "sleepy" : m.mood

      const hovered = !!center && !pointer.touch && Math.hypot(pointer.x - center.x, pointer.y - center.y) < center.r * 0.75

      if (hovered && hoverAt < 0) hoverAt = t

      if (!hovered) hoverAt = -1

      const petted = hovered && t - hoverAt > 0.35 && (mood === "idle" || mood === "listening")

      if (!still) {

        if (m.pending) {

          m.quirk = { q: QUIRKS[m.pending], at: t, side: Math.random() < 0.5 ? -1 : 1 }
          m.pending = null

        }

        if (!nextQuirk) nextQuirk = t + 2 + seed * T.every[1]

        if (!m.quirk && mood === "idle" && !hovered && t >= nextQuirk) {

          const id = T.quirks[Math.floor(Math.random() * T.quirks.length)]!
          m.quirk = { q: QUIRKS[id], at: t, side: Math.random() < 0.5 ? -1 : 1 }

        }

        if (m.quirk && t - m.quirk.at >= m.quirk.q.len) {

          m.quirk = null
          nextQuirk = t + T.every[0] + Math.random() * T.every[1]

        }
      } else m.quirk = null

      const target: Pose = { ...REST }
      mix(target, T.base)
      mix(target, moodPose(mood, still ? 0 : t, still ? 1 : e))

      if (m.quirk) {

        const p = (t - m.quirk.at) / m.quirk.q.len
        mix(target, m.quirk.q.pose(p, m.quirk.side), env(p, m.quirk.q.edge))

      }

      if (petted) mix(target, { cheek: 0.85, lid: 0, tilt: 0.1, lock: 0 }, Math.min(1, (t - hoverAt - 0.35) / 0.25))

      target.lid = Math.min(0.95, target.lid + m.lidBias * (1 - target.lid))

      if (still) Object.assign(cur, target)

      else {

        const f = 1 - Math.exp(-dt * 10 * T.speed)
        const fast = 1 - Math.exp(-dt * 22)
        for (const k of KEYS) cur[k] += (target[k] - cur[k]) * (FAST.has(k) ? fast : f)

      }

      phase += dt * T.speed * cur.energy

      if (m.start < 0) m.start = t

      const k = still || m.from === m.to ? 1 : ease(Math.min(1, (t - m.start) / MORPH))

      if (k >= 1) m.from = m.to

      body.current?.setAttribute("d", splatPath(m.from, m.to, k, still ? 0 : phase, seed))
      const sq = cur.squash

      whole.current?.setAttribute(
        "transform",
        `translate(0 ${cur.hop.toFixed(2)}) translate(50 82) scale(${(1 + (1 - sq) * 0.6).toFixed(3)} ${sq.toFixed(3)}) translate(-50 -82)`,
      )

      let sy = 1

      if (!still) {

        if (!nextBlink) nextBlink = t + 1 + seed * 3

        if (m.blinkNow || (t >= nextBlink && blinkStart < 0 && cur.lid < 0.75)) {

          blinkStart = t
          m.blinkNow = false

        }

        if (blinkStart >= 0) {

          const b = (t - blinkStart) / T.blinkLen

          if (b >= 1) {

            blinkStart = -1
            doubleBlink = !doubleBlink && T.speed > 1 && Math.random() < 0.2
            nextBlink = doubleBlink ? t + 0.12 : t + T.blink[0] + Math.random() * T.blink[1]

          } else sy = Math.max(0.1, Math.abs(1 - 2 * b))
        }
      }

      let tx = still ? 0 : 2.2 * T.glance * Math.sin(t * 0.45 * T.speed + seed * 6)
      let ty = still ? 0 : 1.2 * T.glance * Math.sin(t * 0.32 * T.speed + seed * 2)

      if (center && m.follow) {

        const dx = pointer.x - center.x
        const dy = pointer.y - center.y
        const d = Math.hypot(dx, dy)
        const reach = d / (d + GAZE_NEAR)
        tx = d ? (dx / d) * reach * GAZE_X : 0
        ty = d ? (dy / d) * reach * GAZE_Y : 0

      }

      tx += (cur.lx - tx) * cur.lock
      ty += (cur.ly - ty) * cur.lock
      const g = still ? 1 : 1 - Math.exp(-dt * 9)
      gx += (tx - gx) * g
      gy += (ty - gy) * g
      face.current?.setAttribute("transform", `translate(${gx.toFixed(2)} ${gy.toFixed(2)}) rotate(${cur.head.toFixed(2)} 50 55)`)

      const open = Math.max(0.05, cur.open * sy)
      eyeL.current?.setAttribute("transform", eyeTransform(EYE_L, cur.scale, Math.max(0.05, open * (1 - 0.92 * cur.winkL))))
      eyeR.current?.setAttribute("transform", eyeTransform(EYE_R, cur.scale, Math.max(0.05, open * (1 - 0.92 * cur.winkR))))
      clipL.current?.setAttribute("d", lidClip(EYE_L, 1, cur.lid, cur.tilt, cur.cheek))
      clipR.current?.setAttribute("d", lidClip(EYE_R, -1, cur.lid, cur.tilt, cur.cheek))

      const want = MOOD_FX[mood]
      const fw = still ? 1 : 1 - Math.exp(-dt * 8)

      for (const name of FX) {

        fxw[name] += ((want === name ? 1 : 0) - fxw[name]) * fw
        const el = fx.current[name]

        if (!el) continue

        const w = fxw[name]
        el.setAttribute("opacity", w < 0.01 ? "0" : w.toFixed(3))

        if (w < 0.01 || still) continue

        const parts = el.children

        if (name === "think")
          for (let i = 0; i < parts.length; i++) {

            const pulse = 0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - i * 0.9))
            parts[i]!.setAttribute("opacity", pulse.toFixed(3))

          }

        else if (name === "sparkle")
          for (let i = 0; i < parts.length; i++) {

            const s = (0.55 + 0.45 * Math.sin(t * 6 + i * 2.1)) * w
            parts[i]!.setAttribute("transform", `translate(${i ? "84 20" : "17 26"}) scale(${s.toFixed(3)}) rotate(${(t * 40 * (i ? 1 : -1)).toFixed(1)})`)

          }

        else if (name === "sweat") parts[0]?.setAttribute("transform", `translate(81 ${(33 + Math.min(1, e / 1.2) * 6).toFixed(2)})`)

        else if (name === "zzz")
          for (let i = 0; i < parts.length; i++) {

            const q = (t * 0.32 + i * 0.5) % 1
            parts[i]!.setAttribute("transform", `translate(${(76 + q * 9).toFixed(2)} ${(28 - q * 20).toFixed(2)}) scale(${(0.55 + q * 0.55).toFixed(3)})`)
            parts[i]!.setAttribute("opacity", Math.sin(q * Math.PI).toFixed(3))

          }
      }
    }

    if (reduced) {

      m.from = m.to
      m.still = () => frame(0, true)
      m.still()

      return () => {

        m.still = null

      }
    }

    bindPointer()
    return subscribe({ read, write: (t) => frame(t, false) })

  }, [seed])

  function poke(e: ReactPointerEvent) {

    if (e.button !== 0) return

    const m = live.current

    if (m.mood !== "idle" && m.mood !== "listening") return

    m.pending = m.temper.poke[Math.floor(Math.random() * m.temper.poke.length)] ?? null

  }

  const top = shade(color, 0.14)
  const bottom = shade(color, -0.12)

  return (
    <svg
      ref={svg}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden
      onPointerDown={poke}
      className={cx("shrink-0", className)}
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={gid} x1="0.15" y1="0.1" x2="0.85" y2="0.95">
          <stop offset="0" style={{ stopColor: top, transition: "stop-color 250ms ease-out" }} />
          <stop offset="1" style={{ stopColor: bottom, transition: "stop-color 250ms ease-out" }} />
        </linearGradient>
        <clipPath id={`${gid}l`}>
          <path ref={clipL} d={initialClip.l} />
        </clipPath>
        <clipPath id={`${gid}r`}>
          <path ref={clipR} d={initialClip.r} />
        </clipPath>
      </defs>
      <g ref={whole}>
        <path ref={body} d={initialD} fill={`url(#${gid})`} />
        <g ref={face}>
          <g clipPath={`url(#${gid}l)`}>
            <g ref={eyeL}>
              <Eye kind={look.l} x={EYE_L} />
            </g>
          </g>
          <g clipPath={`url(#${gid}r)`}>
            <g ref={eyeR}>
              <Eye kind={look.r} x={EYE_R} />
            </g>
          </g>
        </g>
      </g>
      {props && (
        <g pointerEvents="none">
          <g ref={(el) => void (fx.current.think = el)} opacity={0} fill={color}>
            <circle cx={73} cy={24} r={2.4} />
            <circle cx={81} cy={15.5} r={3.2} />
            <circle cx={90} cy={6.5} r={4} />
          </g>
          <g ref={(el) => void (fx.current.sparkle = el)} opacity={0} fill={color}>
            <path d={STAR} transform="translate(17 26)" />
            <path d={STAR} transform="translate(84 20)" />
          </g>
          <g ref={(el) => void (fx.current.sweat = el)} opacity={0}>
            <path d={DROP} fill={SWEAT} transform="translate(81 33)" />
          </g>
          <g ref={(el) => void (fx.current.zzz = el)} opacity={0} fill="none" stroke={shade(color, -0.35)} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d={ZED} />
            <path d={ZED} />
          </g>
        </g>
      )}
    </svg>
  )
}