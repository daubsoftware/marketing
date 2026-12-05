import { Brain, Download, Trash2, type AppIcon } from "@/components/icons"

const ITEMS: { icon: AppIcon, title: string, body: string }[] = [
  {
    icon: Brain,
    title: "See what it remembers",
    body: "With Memory on, a Daub keeps what matters about you across chats. Everything it keeps is listed in Settings, where you can change or remove it.",
  },
  {
    icon: Download,
    title: "Take your data with you",
    body: "Download everything in your account as one file: your Daubs, your chats and your settings. Any time, no request form.",
  },
  {
    icon: Trash2,
    title: "Start over in one step",
    body: "Delete all your chats at once from Settings. Your Daubs and profile stay, so you can pick up fresh.",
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
              Your Daubs, your data
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-on-ink/75 text-pretty sm:text-[19px] dark:text-ink-2">
              A helper you talk to every day should never be a black box. You can see, keep and clear what&apos;s yours.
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