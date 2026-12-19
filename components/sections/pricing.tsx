import { PlanCards } from "@/components/planCards"
import { SectionHead } from "@/components/ui"

export function Pricing() {

  return (
    <section aria-labelledby="pricing-title" id="pricing" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        id="pricing-title"
        title="Every plan has every tool"
        lead="You pay for higher daily limits and for the Claude models."
        center
      />
      <PlanCards className="mt-14" />
    </section>
  )
}