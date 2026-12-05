export function cx(...c: (string | false | null | undefined)[]) {

  return c.filter(Boolean).join(" ")

}

const base =
  "focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.985] motion-reduce:active:scale-100"

const variants = {
  primary: "elev-btn bg-ink text-on-ink hover:bg-ink-hover",
  secondary: "border border-line-strong bg-surface text-ink hover:bg-surface-3",
  ghost: "text-ink-2 hover:bg-surface-3 hover:text-ink",
} as const

const sizes = {
  md: "h-11 rounded-[10px] px-4 text-[15px]",
  lg: "h-12 rounded-xl px-6 text-[16px]",
} as const

export function button(variant: keyof typeof variants = "primary", size: keyof typeof sizes = "md", className?: string) {

  return cx(base, variants[variant], sizes[size], className)

}

export function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  center,
  size = "md",
}: {
  id?: string
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  center?: boolean
  size?: "md" | "display"
}) {

  if (size === "display")
    return (
      <div data-reveal className={cx("max-w-3xl", center && "mx-auto text-center")}>
        {eyebrow && (
          <p className={cx("mb-5 flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-ink-3", center && "justify-center")}>
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {eyebrow}
          </p>
        )}
        <h2 id={id} className="text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] text-balance sm:text-[56px] lg:text-[64px]">
          {title}
        </h2>
        {lead && <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-2 text-pretty sm:text-[19px]">{lead}</p>}
      </div>
    )

  return (
    <div data-reveal className={cx("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="mb-3 text-[14px] font-semibold text-accent">{eyebrow}</p>}
      <h2 id={id} className="text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-balance sm:text-[44px]">
        {title}
      </h2>
      {lead && <p className="mt-4 text-[17px] leading-relaxed text-ink-2 text-pretty sm:text-[18px]">{lead}</p>}
    </div>
  )
}