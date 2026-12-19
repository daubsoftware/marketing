import { Brain, Download, Trash2, type AppIcon } from "@/components/icons"

const ITEMS: { icon: AppIcon, title: string, body: string }[] = [
  {
    icon: Brain,
    title: "See what it remembers",
    body: "With Memory on, a Daub keeps notes about you. You can read, change or delete each one.",
  },
  {
    icon: Download,
    title: "Take your data with you",
    body: "One file with your Daubs, your chats and your settings.",
  },
  {
    icon: Trash2,
    title: "Clear your chats",
    body: "Deletes every chat at once. Your Daubs and your profile stay.",
  },
]

export function Control() {

  return (
    <section aria-labelledby="control-title" className="px-2 sm:px-3">
      <div className="relative overflow-hidden rounded-[28px] bg-ink text-on-ink dark:bg-surface-3 dark:text-ink">
        <div
          aria-hidden
          className="dot-screen absolute inset-0 text-on-ink/25 dark:text-ink/20"
          style={{
            maskImage: "radial-gradient(ellipse 55% 75% at 100% 0%, black 0%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 55% 75% at 100% 0%, black 0%, transparent 75%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <div data-reveal className="max-w-3xl">
            <h2 id="control-title" className="text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] text-balance sm:text-[56px] lg:text-[64px]">
              See&nbsp;it, download&nbsp;it, delete&nbsp;it
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-on-ink/75 text-pretty sm:text-[19px] dark:text-ink-2">
              Your data is in Settings, and you don&apos;t have to ask us for it.
            </p>
          </div>

          <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {ITEMS.map((it, i) => (
              <li
                key={it.title}
                data-reveal
                style={{ "--i": i } as React.CSSProperties}
                className="border-t border-on-ink/20 pt-6 dark:border-line-strong"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[13px] tracking-[0.12em] text-on-ink/60 dark:text-ink-3">0{i + 1}</span>
                  <it.icon className="size-6 text-on-ink/80 dark:text-ink-2" />
                </div>
                <h3 className="mt-8 text-[22px] font-semibold tracking-[-0.015em]">{it.title}</h3>
                <p className="mt-2.5 text-[16px] leading-relaxed text-on-ink/75 dark:text-ink-2">{it.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}