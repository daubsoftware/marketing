import { DaubAvatar } from "@/components/daubAvatar"
import { button } from "@/components/ui"

export default function NotFound() {

  return (
    <section className="mx-auto flex min-h-[60dvh] max-w-md flex-col items-center justify-center px-5 py-24 text-center">
      <DaubAvatar id="tangerine" size={88} mood="oops" />
      <h1 className="mt-8 text-[32px] font-semibold leading-tight tracking-[-0.02em]">This page wandered off</h1>
      <p className="mt-3 text-[17px] leading-relaxed text-ink-2">The link may be old or mistyped. The rest of Daubs is right where you left it.</p>
      <a href="/" className={button("primary", "md", "mt-8")}>
        Back to the home page
      </a>
    </section>
  )
}