export type Theme = "light" | "dark"
export type ThemePreference = Theme | "system"

export const THEME_KEY = "daubs-theme"
export const THEME_EVENT = "daubs-theme-change"

// runs in <head> before first paint, so the page never flashes the wrong theme
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}document.documentElement.classList.add("js")})()`

const DARK_QUERY = "(prefers-color-scheme: dark)"
let followingSystem: (() => void) | null = null

export function currentTheme(): Theme {

  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"

}

export function themePreference(): ThemePreference {

  try {

    const t = localStorage.getItem(THEME_KEY)
    return t === "light" || t === "dark" ? t : "system"

  } catch {

    return "system"

  }
}

function apply(theme: Theme) {

  document.documentElement.dataset.theme = theme
  window.dispatchEvent(new Event(THEME_EVENT))

}

export function watchSystemTheme() {

  if (followingSystem || themePreference() !== "system") return

  const mq = matchMedia(DARK_QUERY)
  const onChange = () => themePreference() === "system" && apply(mq.matches ? "dark" : "light")

  mq.addEventListener("change", onChange)

  followingSystem = () => mq.removeEventListener("change", onChange)

}

export function setThemePreference(pref: ThemePreference) {

  try {

    if (pref === "system") localStorage.removeItem(THEME_KEY)

    else localStorage.setItem(THEME_KEY, pref)

  } catch { }

  if (pref === "system") {

    apply(matchMedia(DARK_QUERY).matches ? "dark" : "light")
    watchSystemTheme()

  } else {

    followingSystem?.()
    followingSystem = null
    apply(pref)

  }
}

export function setTheme(theme: Theme) {

  setThemePreference(theme)

}

export function ensureTheme() {

  if (document.documentElement.dataset.theme) return

  const pref = themePreference()

  apply(pref === "system" ? (matchMedia(DARK_QUERY).matches ? "dark" : "light") : pref)

}