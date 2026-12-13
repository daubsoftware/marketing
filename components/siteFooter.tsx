import { DiscordSocialLogo, GitHubSocialLogo, InstagramSocialLogo, LinkedInSocialLogo, PrivacyChoicesIcon, XSocialLogo, YouTubeSocialLogo } from "@/components/brandLogos"
import { FooterHills } from "@/components/footerHills"
import { ArrowRight, TikTok } from "@/components/icons"
import { StatusBadge } from "@/components/statusBadge"
import { FOOTER, SOCIALS, WAITLIST_HREF } from "@/lib/site"

const link = "focus-ring -mx-1 inline-flex min-h-11 min-w-11 items-center gap-2 rounded px-1 sm:min-h-8 text-[15px] text-ink-2 transition-colors duration-150 hover:text-ink"

const SOCIAL_ICON: Record<(typeof SOCIALS)[number]["id"], (props: { className?: string }) => React.JSX.Element> = {
  x: XSocialLogo,
  youtube: YouTubeSocialLogo,
  // instagram: InstagramSocialLogo,
  // tiktok: TikTok,
  // linkedin: LinkedInSocialLogo,
  discord: DiscordSocialLogo,
  github: GitHubSocialLogo,
}

const SOCIAL_SIZE: Partial<Record<(typeof SOCIALS)[number]["id"], string>> = {
  // tiktok: "size-5",
  youtube: "w-5",
  discord: "w-5",
}

export function SiteFooter() {

  return (
    <footer className="relative overflow-hidden">
      <div className="flex flex-col gap-12 px-5 pt-16 sm:px-6 sm:pt-20 lg:flex-row lg:justify-between lg:gap-16 lg:px-8">
        <div className="max-w-xs">
          <a href="/" className="focus-ring -ml-1.5 inline-flex h-11 items-center gap-2.5 rounded-lg px-1.5" aria-label="Daubs home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" width={28} height={28} />
            <span className="text-[24px] font-bold tracking-tight">Daubs</span>
          </a>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">AI assistants, each made for one thing you do.</p>
          <a
            href={WAITLIST_HREF}
            className="focus-ring group mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-[14px] font-semibold text-ink transition-colors duration-150 hover:bg-surface-3"
          >
            Join the waitlist
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
          <ul aria-label="Daubs elsewhere" className="-ml-2.5 mt-5 flex flex-wrap items-center gap-0.5">
            {SOCIALS.map((s) => {

              const Glyph = SOCIAL_ICON[s.id]

              return (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Daubs on ${s.label}`}
                    title={s.label}
                    className="focus-ring grid size-11 place-items-center rounded-full text-ink transition-[background-color,transform] duration-150 hover:bg-surface-3 active:scale-90 motion-reduce:active:scale-100"
                  >
                    <Glyph className={SOCIAL_SIZE[s.id] ?? "size-[18px]"} />
                  </a>
                </li>
              )

            })}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 sm:gap-x-12 xl:gap-x-24">
          {FOOTER.map((col) => (
            <nav key={col.title} aria-label={col.title} className="min-w-28">
              <h2 className="text-[14px] font-semibold text-ink">{col.title}</h2>
              <ul className="mt-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={link}>
                      {l.label}
                      {"choices" in l && <PrivacyChoicesIcon className="h-3.5 w-auto" />}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="relative mt-8">
        <FooterHills className="relative h-[270px] sm:h-[350px]" />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-5 gap-y-2 px-5 pb-5 pt-3 text-[14px] text-ink-3 sm:px-6 lg:px-8">
          <p className="rounded bg-page/70 px-1 backdrop-blur-[2px]">© {new Date().getFullYear()} Daubs Software</p>
          <StatusBadge className="-ml-1" />
        </div>
      </div>
    </footer>
  )
}