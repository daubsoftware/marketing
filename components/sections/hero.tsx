import { HeroHalftone } from "@/components/heroHalftone"
import { MorphingText } from "@/components/morphingText"
import { WaitlistForm } from "@/components/waitlistForm"
import { HERO_WORDS } from "@/lib/heroCycle"

export function Hero() {

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden lg:flex lg:min-h-[min(100dvh,880px)] lg:items-center">
      <HeroHalftone className="absolute inset-0" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-[470px] pt-32 sm:px-6 sm:pt-36 lg:py-36">
        <div data-halftone-quiet className="max-w-xl">
          <h1
            id="hero-title"
            className="text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] text-balance sm:text-[64px] lg:text-[72px]"
          >
            Make a Daub for <MorphingText words={HERO_WORDS} />
          </h1>
          <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-ink-2 text-pretty sm:text-[20px]">
            AI assistants, each made for one thing you do and tuned to how you do it.
          </p>
          <WaitlistForm source="hero" className="mt-9" />
        </div>
      </div>
    </section>
  )
}