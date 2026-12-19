import { DAUB_MODELS } from "@/lib/shared"
import { GmailLogo, GoogleCalendarLogo, GoogleDriveLogo, ProtonMailLogo } from "@/components/brandLogos"
import { DaubAvatar } from "@/components/daubAvatar"
import { Check, Code, Globe } from "@/components/icons"
import { SectionHead } from "@/components/ui"

function Scene({ tint, children }: { tint: string, children: React.ReactNode }) {

  return (
    <div
      aria-hidden
      className="relative grid h-48 place-items-center overflow-hidden border-b border-line px-6"
      style={{ background: `linear-gradient(to bottom, color-mix(in oklab, ${tint} 16%, transparent), color-mix(in oklab, ${tint} 4%, transparent))` }}
    >
      <div
        className="dot-screen absolute inset-0 text-ink/10"
        style={{
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />
      <div className="relative w-full transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transition-none">{children}</div>
    </div>
  )

}

const panel = "elev-1 mx-auto rounded-xl border border-line bg-raised"

// tints are Daub preset colors (packages/shared), only mixed into the scene gradient
const CARDS: { title: string, body: string, tint: string, scene: React.ReactNode }[] = [
  {
    title: "Works in your accounts",
    body: "Connect Gmail, Google Calendar and Google Drive, Proton Mail, Notion, OneDrive and more.",
    tint: "#4589F7",
    scene: (
      <div className="mx-auto grid w-fit grid-cols-4 gap-3">
        {[GmailLogo, GoogleCalendarLogo, GoogleDriveLogo, ProtonMailLogo].map((Logo, i) => (
          <span key={i} className="elev-1 grid size-14 place-items-center rounded-2xl border border-line bg-white">
            <Logo className="size-7" />
          </span>
        ))}
      </div>
    ),
  },
  {
    title: "Looks things up",
    body: "Finds current facts and news, and links to where it found them.",
    tint: "#14C9E4",
    scene: (
      <div className={`${panel} max-w-[260px] p-3.5`}>
        <p className="flex items-center gap-2 text-[13px] text-ink-2">
          <Globe className="size-4 text-ink-3" />
          Searched “night train to Vienna”
        </p>
        <ul className="mt-3 space-y-2">
          {["oebb.at", "seat61.com", "nightjet.com"].map((d) => (
            <li key={d} className="flex items-center gap-2 text-[12px] text-ink-3">
              <span className="size-3.5 rounded-full bg-surface-3" />
              {d}
              <span className="ml-auto h-1.5 w-16 rounded-full bg-surface-3" />
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Remembers you",
    body: "Turn Memory on and it still knows in the next chat what you told it in this one.",
    tint: "#976DFF",
    scene: (
      <div className={`${panel} max-w-[250px] px-4 py-3`}>
        <p className="text-[12px] font-medium text-ink-3">Memory</p>
        <ul className="mt-1 divide-y divide-line">
          {["Prefers short replies", "Exam on 14 June"].map((m) => (
            <li key={m} className="flex items-center gap-2 py-2 text-[13px] text-ink">
              <Check className="size-4 text-ok" />
              {m}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Runs code",
    body: "Writes and runs code to get a number right instead of guessing it.",
    tint: "#18C48B",
    scene: (
      <div className="elev-1 mx-auto max-w-[250px] rounded-xl bg-ink p-3.5 font-mono text-[12px] leading-relaxed text-on-ink dark:bg-surface-3 dark:text-ink">
        <p className="flex items-center gap-1.5 text-on-ink/60 dark:text-ink-3">
          <Code className="size-3.5" /> sandbox
        </p>
        <p className="mt-2">const seats = 2</p>
        <p>seats * 59</p>
        <p className="mt-1.5 text-[oklch(78.7%_0.146_160.7)]">→ 118</p>
      </div>
    ),
  },
  {
    title: "Asks other Daubs",
    body: "Your Trip Planner can check the budget with Money Check before it answers you.",
    tint: "#FB4D67",
    scene: (
      <div className="mx-auto flex w-fit items-center">
        <span className="elev-1 grid size-16 place-items-center rounded-full border border-line bg-raised">
          <DaubAvatar id="vermilion" size={44} temperament="playful" mood="asking" follow={false} />
        </span>
        <span className="relative mx-1 h-px w-16 border-t border-dashed border-ink-3">
          <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[oklch(67.3%_0.212_353.6)]" />
        </span>
        <span className="elev-1 grid size-16 place-items-center rounded-full border border-line bg-raised">
          <DaubAvatar id="cobalt" size={44} temperament="curious" mood="reading" follow={false} />
        </span>
      </div>
    ),
  },
  {
    title: "Browses for you",
    body: "Goes through a whole site to find what you asked for, including pages a plain link can't open.",
    tint: "#FB8524",
    scene: (
      <div className={`${panel} max-w-[260px] overflow-hidden`}>
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-surface-3" />
          <span className="size-2 rounded-full bg-surface-3" />
          <span className="size-2 rounded-full bg-surface-3" />
          <span className="ml-2 flex-1 truncate rounded-md bg-surface-2 px-2 py-0.5 text-[11px] text-ink-3">oebb.at/timetable</span>
        </div>
        <div className="space-y-1.5 px-3 py-3">
          <span className="block h-1.5 w-4/5 rounded-full bg-surface-3" />
          <span className="block h-1.5 w-3/5 rounded-full bg-surface-3" />
          <span className="block h-1.5 w-2/3 rounded-full bg-surface-3" />
        </div>
        <p className="border-t border-line px-3 py-2 text-[12px] text-ink-2">Reading the timetable…</p>
      </div>
    ),
  },
]

export function Tools() {

  const models = new Intl.ListFormat("en", { type: "disjunction" }).format(DAUB_MODELS.map((m) => m.label))

  return (
    <section aria-labelledby="tools-title" id="tools" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        size="display"
        id="tools-title"
        title="What a Daub can do"
        lead={`You decide which tools each Daub gets and whether it runs on ${models}. While it works, you see every step.`}
      />

      <ul className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c, i) => (
          <li
            key={c.title}
            data-reveal
            style={{ "--i": i % 3 } as React.CSSProperties}
            className="group overflow-hidden rounded-[24px] border border-line bg-surface transition-[border-color] duration-200 hover:border-line-strong"
          >
            <Scene tint={c.tint}>{c.scene}</Scene>
            <div className="p-6">
              <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-ink">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[15px] text-ink-3">Daubs can also read your files and do exact math.</p>
    </section>
  )
}