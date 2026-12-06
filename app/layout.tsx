import type { Metadata, Viewport } from "next"
import { Geist_Mono, Raleway } from "next/font/google"
import { SiteFooter } from "@/components/siteFooter"
import { SiteHeader } from "@/components/siteHeader"
import { RevealObserver } from "@/components/reveal"
import { SITE_URL } from "@/lib/site"
import { themeInitScript } from "@/lib/theme"
import "./globals.css"

const raleway = Raleway({ subsets: ["latin", "latin-ext"], variable: "--font-raleway" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

const description =
  "Daubs are small AI helpers you shape yourself: a name, a color, a personality and the tools it can use. Then just talk."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Make Your Own AI Agents | Daubs", template: "%s | Daubs" },
  description,
  applicationName: "Daubs",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Daubs",
    url: "/",
    title: "Make Your Own AI Agents | Daubs",
    description,
  },
  twitter: { card: "summary_large_image", title: "Make Your Own AI Agents | Daubs", description },
}

export const viewport: Viewport = {
  // browser chrome color, hex because the meta tag doesn't take oklch
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0c0e" },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {

  return (
    <html lang="en" suppressHydrationWarning className={`${raleway.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh font-sans text-ink">
        <a
          href="#main"
          className="focus-ring fixed left-3 top-3 z-50 -translate-y-20 inline-flex min-h-11 items-center rounded-lg bg-ink px-4 text-[15px] font-semibold text-on-ink transition-transform duration-150 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  )
}