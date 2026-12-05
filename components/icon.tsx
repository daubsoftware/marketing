import { createElement, useId, type SVGProps } from "react"
import { svgPathBbox } from "svg-path-bbox"

export type Attrs = Record<string, string | number>
export type IconData = readonly (readonly [string, Readonly<Attrs>])[]
export type Role = "fill" | "hole" | "line"
type Box = [number, number, number, number]

interface Prepared {
  parts: { tag: string, geo: Attrs, role: Role, w: number }[]
  sig: string
}

const cache = new WeakMap<IconData, Prepared>()
const PRESENTATION = new Set(["stroke", "strokeWidth", "fill", "key", "strokeLinecap", "strokeLinejoin", "opacity", "fillRule", "clipRule"])

function isClosed(tag: string, a: Readonly<Attrs>) {

  if (tag === "circle" || tag === "ellipse" || tag === "rect" || tag === "polygon") return true

  return tag === "path" && /z/i.test(String(a.d ?? ""))

}

function bbox(tag: string, a: Readonly<Attrs>): Box | null {

  const n = (k: string) => Number(a[k] ?? 0)

  switch (tag) {
    case "circle":
      return [n("cx") - n("r"), n("cy") - n("r"), n("cx") + n("r"), n("cy") + n("r")]
    case "ellipse":
      return [n("cx") - n("rx"), n("cy") - n("ry"), n("cx") + n("rx"), n("cy") + n("ry")]
    case "rect":
      return [n("x"), n("y"), n("x") + n("width"), n("y") + n("height")]
    case "polygon": {

      const p = String(a.points ?? "").trim().split(/[\s,]+/).map(Number)
      const xs = p.filter((_, i) => i % 2 === 0)
      const ys = p.filter((_, i) => i % 2 === 1)
      return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]

    }
    case "path":
      return svgPathBbox(String(a.d ?? "")) as Box
    default:
      return null
  }
}

const inside = (a: Box, b: Box) => a !== b && a[0] >= b[0] - 0.01 && a[1] >= b[1] - 0.01 && a[2] <= b[2] + 0.01 && a[3] <= b[3] + 0.01 && (a[2] - a[0]) * (a[3] - a[1]) < (b[2] - b[0]) * (b[3] - b[1])

export function prepare(icon: IconData): Prepared {

  const hit = cache.get(icon)

  if (hit) return hit

  const items = icon.map(([tag, attrs]) => {

    const geo: Attrs = {}
    for (const [k, v] of Object.entries(attrs)) if (!PRESENTATION.has(k)) geo[k] = v
    const closed = isClosed(tag, attrs)
    return { tag, geo, closed, box: closed ? bbox(tag, attrs) : null, w: Number(attrs.strokeWidth ?? 1.5) }

  })

  const parts = items.map((it) => {

    if (!it.closed || !it.box) return { tag: it.tag, geo: it.geo, role: "line" as Role, w: it.w }

    const depth = items.filter((o) => o.box && inside(it.box!, o.box)).length
    return { tag: it.tag, geo: it.geo, role: (depth % 2 === 0 ? "fill" : "hole") as Role, w: it.w }

  })

  let h = 2166136261
  for (const ch of JSON.stringify(icon)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  const prepared = { parts, sig: (h >>> 0).toString(36) }
  cache.set(icon, prepared)
  return prepared

}

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "strokeWidth"> {
  icon: IconData
  strokeWidth?: number
}

export function Icon({ icon, strokeWidth = 1.75, width = 24, height = 24, ...rest }: IconProps) {

  const { parts, sig } = prepare(icon)
  const uid = `i${sig}${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const delta = strokeWidth - 1.5
  const round = { strokeLinecap: "round", strokeLinejoin: "round" } as const

  const draw = (role: Role, extra: (w: number) => object, keyPrefix: string) =>
    parts.map((p, i) => (p.role === role ? createElement(p.tag, { key: `${keyPrefix}${i}`, ...p.geo, ...extra(p.w + delta) }) : null))

  const hasFill = parts.some((p) => p.role === "fill")

  return (
    <svg viewBox="0 0 24 24" width={width} height={height} fill="none" aria-hidden focusable="false" {...rest}>
      <defs>
        {hasFill && <clipPath id={`${uid}c`}>{draw("fill", () => ({}), "c")}</clipPath>}
        <mask id={`${uid}m`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          {draw("line", (w) => ({ fill: "none", stroke: "#fff", strokeWidth: w, ...round }), "l")}
          {draw("fill", (w) => ({ fill: "#fff", stroke: "#fff", strokeWidth: w, ...round }), "f")}
          {draw("hole", () => ({ fill: "#000" }), "h")}
          {hasFill && (
            <g clipPath={`url(#${uid}c)`}>{draw("line", (w) => ({ fill: "none", stroke: "#000", strokeWidth: w + 0.5, ...round }), "k")}</g>
          )}
        </mask>
      </defs>
      <rect x="-4" y="-4" width="32" height="32" fill="currentColor" mask={`url(#${uid}m)`} />
    </svg>
  )
}