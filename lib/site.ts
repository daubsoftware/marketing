export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.daubs.app"
export const WAITLIST_ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_URL?.trim() || "/api/waitlist"
export const WAITLIST_HREF = "/#waitlist"
export const YOUTUBE_ID = process.env.NEXT_PUBLIC_YOUTUBE_ID ?? ""
export const DOCS_URL = (process.env.NEXT_PUBLIC_DOCS_URL ?? "https://docs.daubs.app").replace(/\/+$/, "")
export const CONTACT_EMAIL = "hi@daubs.app"
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "https://dash.daubs.app").replace(/\/+$/, "")

export const FOOTER = [
  {
    title: "Product",
    links: [
      { href: "/#daubs", label: "Meet the Daubs" },
      { href: "/#make", label: "Make your own" },
      { href: "/#tools", label: "Tools" },
      { href: "/pricing", label: "Pricing" },
      { href: "/download", label: "Download" },
      { href: "/#faq", label: "FAQ" }
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blogs", label: "Blog" },
      { href: DOCS_URL, label: "Docs" },
      { href: `${DOCS_URL}/quickstart`, label: "Quickstart" },
      { href: `${DOCS_URL}/tools/overview`, label: "Tools guide" },
      { href: `${DOCS_URL}/troubleshooting`, label: "Help" }
    ],
  },
  {
    title: "Company",
    links: [
      { href: WAITLIST_HREF, label: "Waitlist" },
      { href: `mailto:${CONTACT_EMAIL}`, label: "Contact" }
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/privacy", label: "Privacy Policy" },
      { href: "/legal/terms", label: "Terms of Service" },
      { href: "/legal/cookies", label: "Cookies", choices: true },
      { href: "/legal/acceptable-use", label: "Acceptable Use" },
      { href: "/legal/subprocessors", label: "Subprocessors" },
      { href: "/legal/dpa", label: "DPA" }
    ],
  },
] as const

export const STATUS_URL = "https://status.daubs.app"

export const NAV = [
  { href: "/", label: "Home" },
  // { href: "/features", label: "Features" }, // planned
  { href: "/pricing", label: "Pricing" },
  { href: "/download", label: "Download" },
  { href: "/blogs", label: "Blog" },
  // { href: "/changelog", label: "Changelog" } // planned
] as const

export const SOCIALS = [
  { id: "x", label: "X", href: "https://x.com/daubsapp" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@daubsapp" },
  // { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  // { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@" },
  // { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/" },
  { id: "discord", label: "Discord", href: "https://discord.gg/" },
  { id: "github", label: "GitHub", href: "https://github.com/daubsoftware" }
] as const