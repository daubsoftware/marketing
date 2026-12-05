"use client"

import { PLAN_IDS, PLANS, type PlanId } from "@daubs/shared"
import { motion, MotionConfig } from "framer-motion"
import { ArrowRight, CircleCheck } from "@/components/icons"
import { button, cx } from "@/components/ui"
import { PRICES } from "@/lib/pricing"
import { WAITLIST_HREF } from "@/lib/site"

export type Cycle = "monthly" | "yearly"

const POPULAR: PlanId = "pro"
const PLUS: Partial<Record<PlanId, string>> = { pro: "Everything in Free, plus:", ultra: "Everything in Pro, plus:" }

const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`

export function PlanCards({
  cycle = "monthly",
  reveal = "view",
  headingLevel = 3,
  className,
}: {
  cycle?: Cycle
  reveal?: "load" | "view"
  headingLevel?: 2 | 3
  className?: string
}) {

  const H = headingLevel === 2 ? "h2" : "h3"
  const shown = { opacity: 1, y: 0 }

  return (
    <MotionConfig reducedMotion="user">
      <div className={cx("mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8", className)}>
        {PLAN_IDS.map((id, index) => {

          const plan = PLANS[id]
          const prices = PRICES[id]
          const price = prices ? (cycle === "yearly" ? (prices.yearly ?? prices.monthly * 12) : prices.monthly) : null

          return (
            <motion.div
              key={id}
              className={cx("elev-2 relative flex h-full flex-col rounded-[28px] border bg-raised p-6 text-ink lg:p-8", id === POPULAR ? "border-ink" : "border-line")}
              initial={{ opacity: 0, y: 24 }}
              {...(reveal === "load" ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "-60px" } })}
              whileHover={{ y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
              transition={{ duration: 0.5, delay: (reveal === "load" ? 0.15 : 0) + 0.08 * index, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="mb-8">
                <H className="text-[28px] font-semibold tracking-[-0.02em]">{plan.name}</H>
                <p className="mt-2 text-[16px] leading-snug text-ink-2 md:min-h-[2lh]">{plan.tagline}</p>

                <p className="mt-8 flex flex-wrap items-baseline gap-1.5">
                  {price !== null ? (
                    <>
                      <span className="text-[48px] font-bold leading-none tracking-[-0.03em] tabular-nums lg:text-[56px]">{money(price)}</span>
                      <span className="text-[17px] font-semibold text-ink-3">/ {cycle === "monthly" ? "month" : "year"}</span>
                    </>
                  ) : (
                    <span className="text-[40px] font-bold leading-none tracking-[-0.03em] lg:text-[48px]">—</span>
                  )}
                </p>
              </div>

              <ul className="mb-10 flex-1 space-y-4">
                {PLUS[id] && <li className="pb-1 text-[15px] font-semibold">{PLUS[id]}</li>}
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 size-5 shrink-0" />
                    <span className="text-[16px] font-medium leading-snug">{perk}</span>
                  </li>
                ))}
              </ul>

              {price !== null ? (
                <a href={WAITLIST_HREF} className={button("primary", "lg", "group h-14 w-full rounded-2xl")}>
                  Join the waitlist
                  <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex h-14 w-full items-center justify-center rounded-2xl bg-surface-3 text-[16px] font-semibold text-ink-3"
                >
                  Coming soon
                </button>
              )}
            </motion.div>
          )
        })}
      </div>
    </MotionConfig>
  )
}