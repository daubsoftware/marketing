"use client"

import { useEffect, useId, useRef } from "react"
import { heroPhase, heroTime } from "@/lib/heroCycle"

export function MorphingText({ words }: { words: readonly string[] }) {

  const filterId = `morph${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const root = useRef<HTMLSpanElement>(null)
  const a = useRef<HTMLSpanElement>(null)
  const b = useRef<HTMLSpanElement>(null)

  useEffect(() => {

    const el = root.current
    const A = a.current
    const B = b.current

    if (!el || !A || !B || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const filter = `url(#${filterId}) blur(0.5px)`

    const show = (span: HTMLSpanElement, f: number) => {

      span.style.filter = f >= 1 ? "" : `blur(${Math.min(8 / Math.max(f, 0.001) - 8, 100).toFixed(2)}px)`
      span.style.opacity = f <= 0 ? "0" : f >= 1 ? "1" : String(Math.pow(f, 0.4))

    }

    let raf = 0
    let visible = true
    let resting = false

    const frame = (now: number) => {

      const { from, to, k } = heroPhase(heroTime(now), words.length)

      if (A.textContent !== words[from]) A.textContent = words[from]

      if (B.textContent !== words[to]) B.textContent = words[to]

      if (k === 0) {

        if (!resting) {

          resting = true
          el.style.filter = ""
          show(A, 1)
          show(B, 0)

        }
      } else {

        resting = false
        el.style.filter = filter
        show(A, 1 - k)
        show(B, k)

      }

      raf = visible ? requestAnimationFrame(frame) : 0

    }

    const io = new IntersectionObserver(([entry]) => {

      visible = entry.isIntersecting

      if (visible && !raf) raf = requestAnimationFrame(frame)

    })

    io.observe(el)
    raf = requestAnimationFrame(frame)

    return () => {

      cancelAnimationFrame(raf)
      io.disconnect()

    }
  }, [filterId, words])

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span ref={root} aria-hidden className="relative block h-[1lh]">
        <span ref={a} className="absolute inset-x-0 top-0 whitespace-nowrap">
          {words[0]}
        </span>
        <span ref={b} className="absolute inset-x-0 top-0 whitespace-nowrap" style={{ opacity: 0 }}>
          {words[1]}
        </span>
        <svg className="pointer-events-none absolute size-0" aria-hidden focusable="false">
          <defs>
            <filter id={filterId}>
              <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 10 -3" />
            </filter>
          </defs>
        </svg>
      </span>
    </>
  )
}