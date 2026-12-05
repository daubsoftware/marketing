import { DAUB_PRESETS } from "@daubs/shared"
import { DaubAvatar } from "@/components/daubAvatar"
import { type AppIcon, Book, Calculator, CalendarAdd, Code, Dumbbell, Globe, Mail, Pen } from "@/components/icons"
import { SectionHead } from "@/components/ui"

const JOBS: { daub: string, icon: AppIcon, name: string, job: string }[] = [
  { daub: "cobalt", icon: Book, name: "Study Buddy", job: "Quizzes you and explains what you got wrong." },
  { daub: "vermilion", icon: Mail, name: "Inbox Helper", job: "Sorts your email and drafts replies." },
  { daub: "cyan", icon: Globe, name: "Trip Planner", job: "Finds trains and stays, with prices and sources." },
  { daub: "emerald", icon: Dumbbell, name: "Gym Coach", job: "Plans your workouts around your week." },
  { daub: "marigold", icon: Calculator, name: "Money Check", job: "Works out budgets and splits, to the cent." },
  { daub: "violet", icon: Code, name: "Code Helper", job: "Writes code and runs it to check the answer." },
  { daub: "magenta", icon: Pen, name: "Writing Editor", job: "Tightens your drafts and keeps your voice." },
  { daub: "tangerine", icon: CalendarAdd, name: "Week Planner", job: "Lines up your calendar and to-dos." },
]

const PRESET = new Map(DAUB_PRESETS.map((d) => [d.id, d]))

export function Jobs() {

  return (
    <section aria-labelledby="make-title" id="make" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        id="make-title"
        title="Give each Daub a job"
        lead="Start with one of these, then make it yours: its name, look, personality and tools."
      />

      <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {JOBS.map((j, i) => {

          const d = PRESET.get(j.daub)!

          return (
            <li
              key={j.name}
              data-reveal
              style={{ "--i": i % 4 } as React.CSSProperties}
              className="group rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong motion-reduce:hover:translate-y-0"
            >
              <div className="relative w-fit">
                <DaubAvatar id={d.id} size={76} temperament={d.expression} follow={false} />
                <j.icon
                  aria-hidden
                  className="absolute bottom-2.5 left-1/2 size-6 -translate-x-1/2 -rotate-6 text-white drop-shadow-[0_1px_1.5px_oklch(15.3%_0.005_248.2/0.35)] transition-transform duration-200 group-hover:rotate-0 motion-reduce:transition-none"
                />
              </div>
              <h3 className="mt-6 text-[17px] font-semibold text-ink">{j.name}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{j.job}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}