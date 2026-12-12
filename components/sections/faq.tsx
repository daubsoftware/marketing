import { DAUB_MODELS } from "@/lib/shared"
import { Plus } from "@/components/icons"
import { SectionHead } from "@/components/ui"

const models = new Intl.ListFormat("en", { type: "disjunction" }).format(DAUB_MODELS.map((m) => m.label))

const FAQ: { q: string, a: string }[] = [
  {
    q: "What is a Daub?",
    a: "An AI helper you shape yourself. You give it a name, a color and a look, pick its personality, tell it what it's for and choose which tools it may use. Most people end up with a few: one for studying, one for work, one for the gym.",
  },
  {
    q: "When can I start?",
    a: "We're letting people in from the waitlist a group at a time. Leave your email and we'll write when your spot opens.",
  },
  {
    q: "How much does Daubs cost?",
    a: "For now Daubs is open only to beta testers, who get Max without paying while they help us test it. After the beta there are three plans, Pro, Ultra and Max, with every Daub and every tool and more room each day the higher you go. There's no free plan.",
  },
  {
    q: "Which AI models do Daubs run on?",
    a: `Each Daub runs on ${models}. You choose per Daub when you make it, and you can change it later. Claude Haiku is on Ultra and Max, Claude Sonnet on Max.`,
  },
  {
    q: "Can a Daub look things up online?",
    a: "Yes. With web search on, it finds current facts and news and shows its sources under the answer. It can also open a link you share and read the page or PDF.",
  },
  {
    q: "Does it remember me?",
    a: "If you turn Memory on for a Daub, it remembers what matters about you across chats. Settings lists everything it keeps, and you can change or delete any of it.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. Daubs works in your browser, and you sign in with your email. No password to remember.",
  },
]

export function Faq() {

  return (
    <section aria-labelledby="faq-title" id="faq" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead id="faq-title" title="Questions, answered" />
        <div data-reveal className="lg:min-h-[37rem]">
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <details key={f.q} name="faq" className="group">
                <summary className="focus-ring flex min-h-16 list-none items-center justify-between gap-4 rounded-lg py-4 text-[17px] font-semibold text-ink transition-colors duration-150 hover:text-ink-2">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" />
                </summary>
                <div className="faq-body">
                  <p className="max-w-prose pb-6 pr-9 text-[16px] leading-relaxed text-ink-2">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}