"use client"

import { useEffect, useRef, useState } from "react"
import { DAUB_PRESETS } from "@/lib/shared"
import { DAUB_EYES, DaubAvatar, defaultEyes, type DaubEyes, type DaubMood } from "@/components/daubAvatar"
import { SparklesText } from "@/components/sparklesText"

const ACTS: DaubMood[] = ["searching", "reading", "asking", "writing", "calculating", "happy", "happy"]

const SPOTS = [
  { size: 170, y: 0, r: -6, bob: 3.6 },
  { size: 156, y: 40, r: 5, bob: 4.2 },
  { size: 176, y: -4, r: -3, bob: 3.9 },
  { size: 148, y: 52, r: 8, bob: 4.6 },
  { size: 166, y: 10, r: -5, bob: 3.4 },
  { size: 158, y: 46, r: 4, bob: 4.4 },
  { size: 172, y: 14, r: -7, bob: 3.8 },
  { size: 150, y: 58, r: 6, bob: 4.1 },
  { size: 140, y: 26, r: -2, bob: 3.5 },
]

export function Parade() {

  const [moods, setMoods] = useState<DaubMood[]>(() => DAUB_PRESETS.map(() => "idle"))
  const [eyes, setEyes] = useState<DaubEyes[]>(() => DAUB_PRESETS.map((d) => defaultEyes(d.id)))
  const row = useRef<HTMLUListElement>(null)

  useEffect(() => {

    const el = row.current

    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const timers = new Set<number>()

    const later = (fn: () => void, ms: number) => {

      const id = window.setTimeout(() => {

        timers.delete(id)
        fn()

      }, ms)

      timers.add(id)

    }

    const busy = new Set<number>()
    let on = false

    const act = () => {

      if (!on) return

      const free = DAUB_PRESETS.map((_, i) => i).filter((i) => !busy.has(i))

      if (free.length && Math.random() < 0.35) {

        const i = free[Math.floor(Math.random() * free.length)]!

        setEyes((e) =>
          e.map((v, j) => {

            if (j !== i) return v

            const other = DAUB_EYES.filter((x) => x !== v)
            return other[Math.floor(Math.random() * other.length)]!

          }),
        )

      } else if (free.length) {

        const i = free[Math.floor(Math.random() * free.length)]!
        const mood = ACTS[Math.floor(Math.random() * ACTS.length)]!
        busy.add(i)
        setMoods((m) => m.map((v, j) => (j === i ? mood : v)))

        later(
          () => {

            busy.delete(i)
            setMoods((m) => m.map((v, j) => (j === i ? "idle" : v)))

          },
          mood === "happy" ? 1800 : 2600 + Math.random() * 1200,
        )

      }

      later(act, 1100 + Math.random() * 900)

    }

    const io = new IntersectionObserver(([entry]) => {

      const was = on
      on = entry.isIntersecting

      if (on && !was) later(act, 600)

    })

    io.observe(el)

    return () => {

      io.disconnect()
      for (const id of timers) clearTimeout(id)

    }
  }, [])

  return (
    <section aria-labelledby="parade-title" id="daubs" className="scroll-mt-16 mx-auto max-w-6xl overflow-x-clip px-4 pt-12 sm:px-6 sm:pt-16">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_minmax(0,400px)] lg:gap-16">
        <h2
          id="parade-title"
          data-reveal
          className="text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] text-balance sm:text-[48px] lg:text-[56px]"
        >
          Your own team of AI <SparklesText>helpers</SparklesText>
        </h2>
        <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="space-y-3 text-[17px] leading-relaxed text-ink-2 lg:pt-2">
          <p>
            <strong className="font-semibold text-ink">One assistant for everything ends up good at nothing.</strong> A Daub has
            one job: your research, your trips, your code, your week. It knows that job and remembers how you work.
          </p>
        </div>
      </div>

      <ul
        ref={row}
        aria-hidden
        className="mt-10 flex flex-wrap items-start justify-center gap-y-2 pb-6 [--k:0.5] sm:mt-14 sm:[--k:0.6] lg:flex-nowrap lg:justify-between lg:pb-12 lg:[--k:0.8] xl:[--k:1]"
      >
        {DAUB_PRESETS.map((d, i) => {

          const s = SPOTS[i % SPOTS.length]!

          return (
            <li
              key={d.id}
              data-reveal
              className="w-1/3 translate-y-[calc(var(--y)*var(--k))] sm:w-1/5 lg:w-[calc(var(--s)*0.66*var(--k))]"
              style={{ "--i": i, "--y": `${s.y}px`, "--s": `${s.size}px`, "--n": s.size } as React.CSSProperties}
            >
              <div className="daub-bob flex w-full justify-center" style={{ animationDuration: `${s.bob}s`, animationDelay: `${-i * 0.7}s` }}>
                <div className="aspect-square w-[calc(var(--n)/176*82%)] shrink-0 sm:w-[calc(var(--n)/176*100%)] lg:w-[calc(var(--s)*var(--k))]" style={{ rotate: `${s.r}deg` }}>
                  <DaubAvatar id={d.id} size={s.size} temperament={d.expression} mood={moods[i]} eyes={eyes[i]} follow={false} className="size-full" />
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}