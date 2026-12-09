"use client"

import { PLAN_IDS, PLANS } from "@/lib/shared"
import { motion, MotionConfig } from "framer-motion"
import { useState } from "react"
import { ArrowRight, Check, Info, Minus, Plus } from "@/components/icons"
import { type Cycle, PlanCards } from "@/components/planCards"
import { cx } from "@/components/ui"
import { COMPARE, type Cell, PRICES } from "@/lib/pricing"
import { CONTACT_EMAIL, WAITLIST_HREF } from "@/lib/site"

const SAVING = (() => {

  let best = 0

  for (const id of PLAN_IDS) {

    const p = PRICES[id]

    if (p?.yearly && p.monthly) best = Math.max(best, 1 - p.yearly / (p.monthly * 12))

  }

  return best > 0 ? `Save ${Math.round(best * 100)}%` : null

})()

const ROWS = COMPARE.flatMap((g) => g.rows)

const FAQ: { q: string, a: string }[] = [
  {
    q: "Is there a free plan?",
    a: "No. For now Daubs is open only to beta testers, who get in from the waitlist and get Max without paying while they help us test it. After the beta there are three plans: Pro, Ultra and Max.",
  },
  {
    q: "How are the plans different?",
    a: "In how much room you get each day (messages, searches, code runs, other tool uses and your AI budget), how many Daubs you can make, and the models. Every plan has every Daub, every tool and DeepSeek. Ultra and Max add Claude Haiku.",
  },
  {
    q: "When can I get Pro, Ultra or Max?",
    a: "They aren't on sale yet. When they are, their prices will be on this page. Until then, join the waitlist to become a beta tester.",
  },
  {
    q: "What happens when I use up a daily allowance?",
    a: "Your Daub tells you, and the allowance comes back at midnight UTC. If a tool runs out first, the Daub answers without it.",
  },
  {
    q: "Do unused allowances carry over?",
    a: "No. Each allowance starts fresh every day at midnight UTC.",
  },
]

function Value({ v }: { v: Cell }) {

  if (v === true)
    return (
      <>
        <Check className="size-5 text-on-band" />
        <span className="sr-only">Included</span>
      </>
    )

  if (v === false)
    return (
      <>
        <Minus className="size-5 text-on-band/25" />
        <span className="sr-only">Not included</span>
      </>
    )

  return <span className="tabular-nums">{v}</span>

}

function Wave({ d, className }: { d: string, className?: string }) {

  return (
    <div aria-hidden className={cx("relative z-10 w-full overflow-hidden leading-none", className)}>
      <svg className="relative block h-[60px] w-full md:h-[100px] lg:h-[140px]" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path className="fill-band" d={d} />
      </svg>
    </div>
  )

}

export function PricingPageContent() {

  const [cycle, setCycle] = useState<Cycle>("monthly")

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-hidden">
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-36 sm:px-6 sm:pt-44">
          <div className="mb-20 text-center">
            <motion.h1
              className="mx-auto max-w-3xl text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] text-balance sm:text-[64px] lg:text-[72px]"
              initial={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.35 }}
            >
              Pick the room you need
            </motion.h1>
            <motion.p
              className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2 text-pretty sm:text-[19px]"
              initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Every plan gets every Daub and every tool. Ultra and Max add Claude, and bigger plans give you more room each day.
            </motion.p>

            <motion.div
              className="mx-auto mt-8 w-fit max-w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <p className="flex items-center gap-3 rounded-2xl border border-accent/20 bg-accent/10 px-5 py-3.5 text-left text-[14px] font-medium text-[color-mix(in_oklab,var(--color-accent)_80%,var(--color-ink))]">
                <Info className="size-5 shrink-0" />
                <span>
                  Daubs is in beta and open only to beta testers, who get Max for free. Plans go on sale after it. Get in from the{" "}
                  <a
                    href={WAITLIST_HREF}
                    className="focus-ring group inline-flex items-center gap-1 rounded font-bold underline underline-offset-2 transition-colors duration-150 hover:text-ink"
                  >
                    waitlist
                    <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </a>
                </span>
              </p>
            </motion.div>

            <motion.div
              className="mt-12 flex items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className={cx("text-[16px] font-semibold transition-colors duration-150", cycle === "monthly" ? "text-ink" : "text-ink-3")}>Monthly</span>
              <button
                type="button"
                role="switch"
                aria-checked={cycle === "yearly"}
                aria-label="Bill yearly"
                onClick={() => setCycle((c) => (c === "monthly" ? "yearly" : "monthly"))}
                className={cx(
                  "focus-ring relative inline-flex h-10 w-20 items-center rounded-full shadow-inner transition-colors duration-200 after:absolute after:-inset-y-0.5 after:inset-x-0 after:content-['']",
                  cycle === "yearly" ? "bg-ink" : "bg-surface-3 hover:bg-line-strong",
                )}
              >
                <span
                  className={cx(
                    "inline-block size-8 rounded-full bg-surface shadow-md transition-transform duration-200 motion-reduce:transition-none",
                    cycle === "yearly" ? "translate-x-11" : "translate-x-1",
                  )}
                />
              </button>
              <span className="flex items-center gap-3">
                <span className={cx("text-[16px] font-semibold transition-colors duration-150", cycle === "yearly" ? "text-ink" : "text-ink-3")}>Yearly</span>
                {SAVING && (
                  <span className="rounded-full bg-daub-marigold px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider text-black">{SAVING}</span>
                )}
              </span>
            </motion.div>
          </div>

          <PlanCards cycle={cycle} reveal="load" headingLevel={2} />
        </div>

        <Wave
          className="mt-8 -mb-px md:mt-16"
          d="M0,160L80,170.7C160,181,320,203,480,192C640,181,800,139,960,128C1120,117,1280,139,1360,149.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
        />

        <motion.section
          aria-labelledby="compare-title"
          className="relative z-10 w-full bg-band px-4 pb-20 pt-10 text-on-band sm:px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
        >
          <div className="mx-auto max-w-5xl">
            <div className="mb-14 text-center">
              <h2 id="compare-title" className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
                Every plan, side by side
              </h2>
              <p className="mt-4 text-[15px] text-on-band/65">Daily allowances reset at midnight UTC</p>
            </div>

            <div className="w-full overflow-x-auto pb-6">
              <div role="table" aria-label="What Pro, Ultra and Max include" className="min-w-[340px]">
                <div role="row" className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-2 sm:grid-cols-[1.6fr_1fr_1fr_1fr] sm:gap-4 border-b border-on-band/15 py-5 text-[13px] font-bold uppercase tracking-wider sm:text-[14px]">
                  <div role="columnheader">
                    <span className="sr-only">Feature</span>
                  </div>
                  {PLAN_IDS.map((id) => (
                    <div key={id} role="columnheader" className="text-center text-on-band/70">
                      {PLANS[id].name}
                    </div>
                  ))}
                </div>

                {ROWS.map((row) => (
                  <div
                    key={row.label}
                    role="row"
                    className="grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center gap-2 sm:grid-cols-[1.6fr_1fr_1fr_1fr] sm:gap-4 rounded-xl border-b border-on-band/10 py-5 transition-colors duration-150 hover:bg-on-band/5"
                  >
                    <div role="rowheader" className="pl-2 text-[14px] font-medium sm:pl-4 sm:text-[15px]">
                      {row.label}
                      {row.hint && <span className="mt-0.5 block text-[13px] font-normal text-on-band/60">{row.hint}</span>}
                    </div>
                    {PLAN_IDS.map((id) => (
                      <div key={id} role="cell" className="flex justify-center text-[15px] font-bold text-on-band sm:text-[16px]">
                        <Value v={row.values[id]} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-center text-[14px] text-on-band/60">Allowances may change while Daubs is in early access.</p>
          </div>
        </motion.section>

        <Wave
          className="-mt-px"
          d="M0,160L80,149.3C160,139,320,117,480,128C640,139,800,181,960,192C1120,203,1280,181,1360,170.7L1440,160L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
        />

        <section aria-labelledby="pricing-faq-title" className="mx-auto grid max-w-6xl gap-12 px-4 pb-24 pt-10 sm:px-6 sm:pb-32 lg:min-h-[40rem] lg:grid-cols-[1fr_1.4fr] lg:content-start">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <h2 id="pricing-faq-title" className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-balance sm:text-[44px]">
              Questions about plans
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-2 text-pretty">
              Something else on your mind? Write to us at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="focus-ring rounded font-semibold text-ink underline underline-offset-4 transition-colors duration-150 hover:text-ink-2"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </motion.div>
          <motion.div
            className="divide-y divide-line border-y border-line"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {FAQ.map((f) => (
              <details key={f.q} name="pricing-faq" className="group">
                <summary className="focus-ring flex min-h-16 list-none items-center justify-between gap-4 rounded-lg py-4 text-[17px] font-semibold text-ink transition-colors duration-150 hover:text-ink-2">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" />
                </summary>
                <div className="faq-body">
                  <p className="max-w-prose pb-6 pr-9 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
                </div>
              </details>
            ))}
          </motion.div>
        </section>
      </div>
    </MotionConfig>
  )
}