"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "@/components/icons"
import { cx } from "@/components/ui"
import { currentTheme, setTheme, THEME_EVENT, type Theme } from "@/lib/theme"

export function ThemeToggle({ className }: { className?: string }) {

  const [theme, setLocal] = useState<Theme | null>(null)

  useEffect(() => {

    const sync = () => setLocal(currentTheme())
    sync()
    window.addEventListener(THEME_EVENT, sync)
    return () => window.removeEventListener(THEME_EVENT, sync)

  }, [])

  const next: Theme = theme === "dark" ? "light" : "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cx(
        "focus-ring grid size-11 place-items-center rounded-full text-ink-2 transition-[color,transform] duration-150 hover:text-ink active:scale-90",
        className,
      )}
    >
      {theme === null ? (
        <span className="size-[18px]" />
      ) : theme === "dark" ? (
        <Sun key="sun" className="step-in size-[18px]" />
      ) : (
        <Moon key="moon" className="step-in size-[18px]" />
      )}
    </button>
  )
}