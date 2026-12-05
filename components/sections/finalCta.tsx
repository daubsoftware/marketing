import { DAUB_PRESETS } from "@daubs/shared"
import { DaubAvatar } from "@/components/daubAvatar"
import { cx } from "@/components/ui"
import { WaitlistForm } from "@/components/waitlistForm"

export function FinalCta() {

  return (
    <section aria-labelledby="cta-title" id="waitlist" className="scroll-mt-4 px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative overflow-hidden rounded-[24px] bg-ink px-5 py-20 text-center text-on-ink sm:py-28 dark:bg-surface-3 dark:text-ink">
        <div
          aria-hidden
          className="dot-screen absolute inset-0 text-on-ink/25 dark:text-ink/20"
          style={{
            maskImage: "radial-gradient(ellipse 75% 85% at 50% 50%, transparent 30%, black 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 85% at 50% 50%, transparent 30%, black 100%)",
          }}
        />
        <div aria-hidden className="relative flex justify-center gap-1.5 sm:gap-4">
          {DAUB_PRESETS.map((d, i) => (
            <span key={d.id} className={cx(i % 2 ? "translate-y-2" : "-translate-y-1", i > 6 && "hidden sm:block")}>
              <span className="block size-11 sm:size-[72px]">
                <DaubAvatar id={d.id} size={72} temperament={d.expression} follow={false} className="size-full" />
              </span>
            </span>
          ))}
        </div>
        <h2 id="cta-title" className="relative mx-auto mt-10 max-w-2xl text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] text-balance sm:text-[52px]">
          Get your first Daubs early
        </h2>
        <p className="relative mx-auto mt-5 max-w-md text-[17px] leading-relaxed text-on-ink/75 sm:text-[18px] dark:text-ink-2">
          We&apos;re opening Daubs a group at a time. Leave your email and we&apos;ll write when it&apos;s your turn.
        </p>
        <WaitlistForm source="final" tone="ink" className="relative mx-auto mt-9" />
      </div>
    </section>
  )
}