"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

export function RevealObserver() {

  const pathname = usePathname()

  useEffect(() => {

    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])")

    if (!("IntersectionObserver" in window)) {

      els.forEach((el) => (el.dataset.shown = "true"))
      return

    }

    const io = new IntersectionObserver(
      (entries) => {

        for (const e of entries) {

          if (!e.isIntersecting) continue

          const el = e.target as HTMLElement
          el.dataset.shown = "true"
          io.unobserve(el)

        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()

  }, [pathname])

  return null

}