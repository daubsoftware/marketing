"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Close, Menu } from "@/components/icons"
import { ThemeToggle } from "@/components/themeToggle"
import { button, cx } from "@/components/ui"
import { NAV, WAITLIST_HREF } from "@/lib/site"

const textLink =
  "focus-ring inline-flex h-11 items-center rounded-lg px-3 text-[15px] font-medium text-ink-2 underline decoration-transparent decoration-[1.5px] underline-offset-[6px] transition-[color,text-decoration-color] duration-150 hover:text-ink hover:decoration-current"

export function SiteHeader() {

  const [open, setOpen] = useState(false)
  const path = usePathname()
  const current = (href: string) => (href.startsWith("/") && (href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined)
  const menuBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {

    if (!open) return

    const onKey = (e: KeyboardEvent) => {

      if (e.key !== "Escape") return

      setOpen(false)
      menuBtn.current?.focus()

    }

    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)

  }, [open])

  return (
    <header className={cx("absolute inset-x-0 top-0 z-40", open && "bg-page")}>
      <div className="grid h-16 grid-cols-[auto_1fr] items-center gap-2 px-4 sm:px-5 lg:grid-cols-[1fr_auto_1fr]">
        <a href="/" data-halftone-quiet className="focus-ring flex h-11 items-center gap-2.5 justify-self-start rounded-lg px-1.5" aria-label="Daubs home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width={24} height={24} />
          <span className="text-[18px] font-bold tracking-tight">Daubs</span>
        </a>

        <nav aria-label="Main" data-halftone-quiet className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((l) => (
            <a key={l.href} href={l.href} aria-current={current(l.href)} className={cx(textLink, "aria-[current=page]:text-ink aria-[current=page]:decoration-current")}>
              {l.label}
            </a>
          ))}
        </nav>

        <div data-halftone-quiet className="flex items-center gap-1.5 justify-self-end lg:mr-[max(0px,calc((100vw-72rem)/2+0.25rem))]">
          <ThemeToggle />
          <a href={WAITLIST_HREF} className={button("primary", "md", "max-[359px]:hidden")}>
            <span className="sm:hidden">Join waitlist</span>
            <span className="max-sm:hidden">Join the waitlist</span>
          </a>
          <button
            ref={menuBtn}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="focus-ring grid size-11 place-items-center rounded-full text-ink-2 transition-[color,transform] duration-150 hover:text-ink active:scale-90 lg:hidden"
          >
            {open ? <Close className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="step-in elev-2 border-y border-line bg-page px-4 pb-5 pt-2 lg:hidden">
          <ul>
            {NAV.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={current(l.href)}
                  className="focus-ring flex h-12 items-center rounded-lg px-2 text-[17px] font-medium text-ink transition-colors duration-150 hover:bg-surface-3 aria-[current=page]:bg-surface-3"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={WAITLIST_HREF} onClick={() => setOpen(false)} className={button("primary", "md", "mt-3 w-full min-[360px]:hidden")}>
            Join the waitlist
          </a>
        </nav>
      )}
    </header>
  )
}