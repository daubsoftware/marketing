export const HERO_WORDS = ["anything", "research", "trips", "coding", "your week", "homework"] as const

export const HOLD = 2.8
export const MORPH = 1
export const CYCLE = HOLD + MORPH

let epoch = -1

export function heroTime(now: number) {

  if (epoch < 0) epoch = now

  return Math.max(0, now - epoch) / 1000

}

export function heroPhase(t: number, count: number) {

  const n = Math.floor(t / CYCLE)
  const phase = t - n * CYCLE

  return { from: n % count, to: (n + 1) % count, k: phase < HOLD ? 0 : Math.min(1, (phase - HOLD) / MORPH) }

}