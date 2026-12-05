"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ArrowRight, CircleCheck } from "@/components/icons"
import { button, cx } from "@/components/ui"
import { WAITLIST_ENDPOINT } from "@/lib/site"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type State = "idle" | "sending" | "done" | "error"
type ErrorKind = "invalid" | "rate" | "server"

export function WaitlistForm({ source, tone = "page", className }: { source: string, tone?: "page" | "ink", className?: string }) {

  const id = useId()
  const [email, setEmail] = useState("")
  const [state, setState] = useState<State>("idle")
  const [errorKind, setErrorKind] = useState<ErrorKind | null>(null)
  const [tried, setTried] = useState(false)
  const [already, setAlready] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const trap = useRef<HTMLInputElement>(null)
  const ink = tone === "ink"
  const valid = EMAIL.test(email.trim())
  const invalidInput = (tried && !valid) || (state === "error" && errorKind === "invalid")

  const problem =
    tried && !valid
      ? email.trim()
        ? "That doesn't look like an email. Check for a typo."
        : "Enter your email to join."
      : state === "error"
        ? errorKind === "invalid"
          ? "That doesn't look like an email. Check for a typo."
          : errorKind === "rate"
            ? "Too many attempts. Try again in a moment."
            : "We couldn't add you just now. Try again in a moment."
        : null

  const finish = (wasAlready: boolean) => {

    setAlready(wasAlready)
    setState("done")

  }

  useEffect(() => {

    if (state === "done") done.current?.focus()

  }, [state])

  const submit = async (e: React.FormEvent) => {

    e.preventDefault()

    if (state === "sending") return

    setTried(true)

    if (!valid) {

      input.current?.focus()
      return

    }

    if (trap.current?.value) return finish(false)

    setState("sending")
    setErrorKind(null)

    try {

      const res = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source }),
      })

      if (res.ok || res.status === 409) return finish(res.status === 409)

      if (res.status === 400) {

        setErrorKind("invalid")
        setState("error")
        input.current?.focus()
        return

      }

      if (res.status === 429) {

        setErrorKind("rate")
        setState("error")
        return

      }

      throw new Error(`waitlist: HTTP ${res.status}`)

    } catch (err) {

      console.warn(err)
      setErrorKind("server")
      setState("error")

    }
  }

  if (state === "done") {

    return (
      <div
        ref={done}
        tabIndex={-1}
        role="status"
        className={cx(
          "step-in flex max-w-md items-start gap-3 rounded-xl border px-4 py-3.5 text-left outline-none",
          ink ? "border-on-ink/15 bg-on-ink/8 dark:border-line-strong dark:bg-surface" : "border-line bg-surface",
          className,
        )}
      >
        <CircleCheck className={cx("mt-0.5 size-5 shrink-0", ink ? "text-on-ink dark:text-ok" : "text-ok")} />
        <p className={cx("text-[15px] leading-relaxed", ink ? "text-on-ink/80 dark:text-ink-2" : "text-ink-2")}>
          <strong className={cx("font-semibold", ink ? "text-on-ink dark:text-ink" : "text-ink")}>
            {already ? "You're already on the list." : "You're on the list."}
          </strong>{" "}
          We&apos;ll email <span className="break-all">{email.trim()}</span> when your spot opens.
        </p>
      </div>
    )

  }

  const sending = state === "sending"

  return (
    <form noValidate onSubmit={submit} className={cx("w-full max-w-md text-left", className)}>
      <label htmlFor={`${id}-email`} className={cx("text-[14px] font-medium", ink ? "text-on-ink/75 dark:text-ink-2" : "text-ink-2")}>
        Your email
      </label>
      <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
        <input
          ref={input}
          id={`${id}-email`}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="name@example.com"
          value={email}
          onChange={(e) => {

            setEmail(e.target.value)

            if (state === "error") {

              setState("idle")
              setErrorKind(null)

            }

          }}
          aria-invalid={invalidInput}
          aria-describedby={problem ? `${id}-problem` : undefined}
          className={cx(
            "h-12 min-w-0 shrink-0 rounded-xl border px-4 text-[16px] sm:flex-1 sm:shrink outline-none transition-[border-color,box-shadow] duration-150",
            "focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-accent)_25%,transparent)]",
            ink
              ? "border-on-ink/20 bg-on-ink/8 text-on-ink placeholder:text-on-ink/55 dark:border-line-strong dark:bg-surface dark:text-ink dark:placeholder:text-placeholder"
              : "border-line-strong bg-surface text-ink placeholder:text-placeholder",
            invalidInput && (ink ? "border-bad-on-ink dark:border-bad" : "border-bad"),
          )}
        />
        <button
          type="submit"
          aria-disabled={sending}
          className={cx(
            ink
              ? "focus-ring inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-on-ink px-6 text-[16px] font-semibold text-ink transition-[background-color,transform] duration-150 hover:bg-surface-3 active:scale-[0.985] focus-visible:outline-on-ink dark:bg-ink dark:text-on-ink dark:hover:bg-ink-hover dark:focus-visible:outline-accent motion-reduce:active:scale-100"
              : button("primary", "lg"),
            "group",
            sending && "cursor-progress opacity-80",
          )}
        >
          {sending ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none" />
              Joining…
            </>
          ) : (
            <>
              Join the waitlist
              <ArrowRight className="size-[18px] transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </>
          )}
        </button>
      </div>
      <input ref={trap} type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />
      <p
        id={`${id}-problem`}
        aria-live="polite"
        className={cx("min-h-6 pt-2 text-[14px]", ink ? "text-bad-on-ink dark:text-bad" : "text-bad")}
      >
        {problem}
      </p>
    </form>
  )
}