"use client"

import { useEffect, useState } from "react"
import { currentTheme, THEME_EVENT, type Theme } from "@/lib/theme"
import { STATUS_URL } from "@/lib/site"

export function StatusBadge({ className }: { className?: string }) {

  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {

    const sync = () => setTheme(currentTheme())
    sync()
    window.addEventListener(THEME_EVENT, sync)
    return () => window.removeEventListener(THEME_EVENT, sync)

  }, [])

  return (
    <span className={className}>
      {theme && (
        <iframe
          key={theme}
          src={`${STATUS_URL}/badge?theme=${theme}`}
          title="Daubs system status"
          width={250}
          height={30}
          loading="lazy"
          scrolling="no"
          className="block h-[30px] w-[250px] max-w-full border-0"
          style={{ colorScheme: "normal" }}
        />
      )}
    </span>
  )
}