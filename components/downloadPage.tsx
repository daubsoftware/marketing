"use client"

import { motion, MotionConfig } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { AndroidLogo, AppleLogo, LinuxLogo, WindowsLogo } from "@/components/brandLogos"
import { ArrowRight, Check, Copy, Download, ExternalLink } from "@/components/icons"
import { button, cx } from "@/components/ui"
import { detectPlatform, PLATFORMS, type Platform, type PlatformId } from "@/lib/downloads"
import type { DesktopRelease } from "@/lib/release"
import { APP_URL, WAITLIST_HREF } from "@/lib/site"

const LOGO: Record<PlatformId, (props: { className?: string }) => React.JSX.Element> = {
  windows: WindowsLogo,
  macos: AppleLogo,
  linux: LinuxLogo,
  ios: AppleLogo,
  android: AndroidLogo,
}

const ease = [0.2, 0.8, 0.2, 1] as const

const GROUPS = {
  desktop: {
    title: "On your computer",
    lead: "Everything in the web app, plus a browser on your computer that a Daub can use for you, and Proton Mail through Proton Mail Bridge.",
    cols: "md:grid-cols-3",
  },
  mobile: {
    title: "On your phone",
    lead: "Talk to your Daubs wherever you are. Your chats stay in sync with your computer and the web.",
    cols: "md:grid-cols-2",
  },
}

const size = (bytes: number) => `${Math.round(bytes / 1024 / 1024)} MB`

const ring = "radial-gradient(circle at 50% 50%, transparent 52px, black 64px, black 92px, transparent 150px)"

function useCopy(text: string) {

  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {

    const ok = await navigator.clipboard.writeText(text).then(() => true, () => false)

    setState(ok ? "copied" : "failed")
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState("idle"), 2500)

    return ok

  }

  return { state, copy }

}

function CopyIcon({ copied, className }: { copied: boolean, className: string }) {

  const layer = "col-start-1 row-start-1 transition-[opacity,scale] duration-150 motion-reduce:transition-none"

  return (
    <span aria-hidden className="grid">
      <Copy className={cx(className, layer, copied && "scale-75 opacity-0")} />
      <Check className={cx(className, layer, !copied && "scale-75 opacity-0")} />
    </span>
  )

}

function InstallCommand({ command }: { command: string }) {

  const { state, copy } = useCopy(command)
  const code = useRef<HTMLElement>(null)

  const onCopy = async () => {

    if (await copy() || !code.current) return

    getSelection()?.selectAllChildren(code.current)

  }

  return (
    <div className="mt-7">
      <div className="rounded-2xl bg-surface-3 p-4 text-[13px] leading-5">
        <button
          type="button"
          onClick={onCopy}
          aria-label="Copy install command"
          className="focus-ring float-right -my-3 -mr-3 ml-1 grid size-11 place-items-center rounded-xl text-ink-2 transition-colors duration-150 hover:text-ink"
        >
          <CopyIcon copied={state === "copied"} className="size-5" />
        </button>
        <code ref={code} className="font-mono wrap-anywhere">{command}</code>
      </div>
      <p role="status" className="mt-3 min-h-[1lh] text-center text-[14px] text-ink-3">
        {state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy, press Ctrl+C" : "Paste it into your terminal"}
      </p>
    </div>
  )

}

function CopyCommandButton({ command, label }: { command: string, label: string }) {

  const { state, copy } = useCopy(command)

  return (
    <button type="button" onClick={copy} className={button("primary", "lg", "h-14 rounded-2xl px-7")}>
      <CopyIcon copied={state === "copied"} className="size-5" />
      <span className="grid" aria-live="polite">
        <span aria-hidden className="invisible col-start-1 row-start-1">{label}</span>
        <span className="col-start-1 row-start-1">{state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : label}</span>
      </span>
    </button>
  )

}

function PlatformCard({ p, index, mine, reveal, release }: { p: Platform, index: number, mine: boolean, reveal: "load" | "view", release: DesktopRelease | null }) {

  const Logo = LOGO[p.id]
  const href = p.id === "windows" && release && !process.env.NEXT_PUBLIC_DOWNLOAD_WINDOWS ? release.url : p.href
  const version = p.id === "windows" && href ? release : null
  const shown = { opacity: 1, y: 0 }

  return (
    <motion.li
      className={cx("group elev-2 relative flex flex-col overflow-hidden rounded-[28px] border bg-raised text-ink", mine ? "border-ink" : "border-line")}
      initial={{ opacity: 0, y: 24 }}
      {...(reveal === "load" ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "-60px" } })}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
      transition={{ duration: 0.5, delay: (reveal === "load" ? 0.25 : 0) + 0.08 * index, ease }}
    >
      <div className="relative grid h-52 place-items-center overflow-hidden border-b border-line bg-surface-2">
        <div
          aria-hidden
          className={cx(
            "dot-screen absolute inset-0 transition-[color,transform] duration-200 group-hover:scale-105 motion-reduce:transition-none",
            mine ? "text-ink/45" : "text-ink/20 group-hover:text-ink/35",
          )}
          style={{ maskImage: ring, WebkitMaskImage: ring }}
        />
        {mine && <div aria-hidden className="dot-screen dot-wave absolute inset-0 text-ink/60" />}
        <div
          aria-hidden
          className="dot-screen absolute inset-0 text-ink/10"
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
          }}
        />
        <Logo className="relative size-14 transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transition-none" />

        {mine && (
          <span className="absolute left-4 top-4 rounded-full bg-ink px-2.5 py-1 text-[12px] font-semibold text-on-ink">Your device</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <h3 className="text-[24px] font-semibold tracking-[-0.02em]">{p.name}</h3>
        <p className="mt-1.5 flex-1 text-[16px] leading-snug text-ink-2">{p.detail}</p>

        {p.command ? (
          <InstallCommand command={p.command} />
        ) : href ? (
          <a href={href} className={button("primary", "lg", "mt-7 h-14 w-full rounded-2xl")}>
            {p.kind === "desktop" ? "Download" : p.action}
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="mt-7 flex h-14 w-full items-center justify-center rounded-2xl bg-surface-3 text-[16px] font-semibold text-ink-3"
          >
            Coming soon
          </button>
        )}

        {version && (
          <p className="mt-3 flex items-center justify-center gap-3 text-[14px] text-ink-3">
            <span>Version {version.version}, {size(version.size)}</span>
            <a href={version.page} target="_blank" rel="noreferrer" className="rounded font-medium text-ink-2 underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
              What's new
            </a>
          </p>
        )}
      </div>
    </motion.li>
  )

}

function Group({
  id,
  title,
  lead,
  items,
  mine,
  reveal,
  cols,
  release,
}: {
  id: string
  title: string
  lead: string
  items: Platform[]
  mine: PlatformId | null
  reveal: "load" | "view"
  cols: string
  release: DesktopRelease | null
}) {

  return (
    <section aria-labelledby={id} className="mt-20">
      <h2 id={id} className="text-[30px] font-semibold tracking-[-0.02em] sm:text-[36px]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-2 text-pretty">{lead}</p>
      <ul className={cx("mt-8 grid grid-cols-1 gap-6 lg:gap-8", cols)}>
        {items.map((p, i) => (
          <PlatformCard key={p.id} p={p} index={i} mine={p.id === mine} reveal={reveal} release={release} />
        ))}
      </ul>
    </section>
  )

}

export function DownloadPageContent({ release }: { release: DesktopRelease | null }) {

  const [mine, setMine] = useState<PlatformId | null>(null)

  useEffect(() => {

    setMine(detectPlatform())

  }, [])

  const current = PLATFORMS.find((p) => p.id === mine)
  const ready = current?.href ? current : null
  const readyHref = ready?.id === "windows" && release && !process.env.NEXT_PUBLIC_DOWNLOAD_WINDOWS ? release.url : ready?.href
  const phoneFirst = current?.kind === "mobile"

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-36 sm:px-6 sm:pb-32 sm:pt-44">
        <div className="text-center">
          <motion.h1
            className="mx-auto max-w-3xl text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] text-balance sm:text-[64px] lg:text-[72px]"
            initial={{ opacity: 0, scale: 0.94, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.35 }}
          >
            Daubs on every device
          </motion.h1>
          <motion.p
            className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2 text-pretty sm:text-[19px]"
            initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your Daubs, chats and settings go with you: on your computer, on your phone and in your browser.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              {current?.command ? (
                <CopyCommandButton command={current.command} label={current.action} />
              ) : ready ? (
                <a href={readyHref} className={button("primary", "lg", "h-14 rounded-2xl px-7")}>
                  <Download className="size-5" />
                  {ready.action}
                </a>
              ) : (
                <a href={WAITLIST_HREF} className={button("primary", "lg", "group h-14 rounded-2xl px-7")}>
                  Join the waitlist
                  <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </a>
              )}
              <a href={APP_URL} className={button("secondary", "lg", "group h-14 rounded-2xl px-7")}>
                Open in your browser
                <ExternalLink className="size-4" />
              </a>
            </div>
            <p className="min-h-[1lh] text-[15px] text-ink-3">
              {current?.command
                ? "Paste it into your terminal, or pick another device below."
                : ready
                ? "Or pick another device below."
                : current
                  ? `Daubs for ${current.name} is coming soon. Join the waitlist and we'll email you when it's out.`
                  : "The apps are coming soon. Join the waitlist and we'll email you when they're out."}
            </p>
          </motion.div>
        </div>

        {(phoneFirst ? ["mobile", "desktop"] as const : ["desktop", "mobile"] as const).map((kind, i) => (
          <Group
            key={kind}
            id={`${kind}-title`}
            title={GROUPS[kind].title}
            lead={GROUPS[kind].lead}
            items={PLATFORMS.filter((p) => p.kind === kind)}
            mine={mine}
            reveal={i === 0 ? "load" : "view"}
            cols={GROUPS[kind].cols}
            release={release}
          />
        ))}
      </div>
    </MotionConfig>
  )

}