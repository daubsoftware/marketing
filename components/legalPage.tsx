import { CONTACT_EMAIL } from "@/lib/site"

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string
  updated: string
  intro: React.ReactNode
  sections: { id: string, title: string, body: React.ReactNode }[]
}) {

  return (
    <article className="mx-auto max-w-2xl px-5 pb-24 pt-14 sm:px-6 sm:pt-20">
      <h1 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[52px]">{title}</h1>
      <p className="mt-4 text-[14px] text-ink-3">Last updated {updated}</p>
      <div className="mt-8 text-[17px] leading-relaxed text-ink-2">{intro}</div>

      <nav aria-label="On this page" className="mt-10 rounded-xl border border-line bg-surface px-5 py-4">
        <h2 className="text-[14px] font-semibold text-ink">On this page</h2>
        <ol className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="focus-ring -mx-1 inline-flex min-h-11 items-center rounded px-1 text-[15px] text-ink-2 transition-colors duration-150 hover:text-ink"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id} className="mt-12">
          <h2 id={s.id} className="scroll-mt-6 text-[24px] font-semibold tracking-[-0.01em]">
            {s.title}
          </h2>
          <div className="mt-3 space-y-4 text-[16px] leading-relaxed text-ink-2">{s.body}</div>
        </section>
      ))}

      <p className="mt-14 border-t border-line pt-6 text-[15px] text-ink-2">
        Questions? Write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="focus-ring rounded font-medium text-ink underline underline-offset-4 hover:decoration-2">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </article>
  )

}

export function A({ href, children }: { href: string, children: React.ReactNode }) {

  return (
    <a href={href} className="focus-ring rounded font-medium text-ink underline underline-offset-4 hover:decoration-2">
      {children}
    </a>
  )
}