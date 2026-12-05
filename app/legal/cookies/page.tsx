import type { Metadata } from "next"
import { A, LegalPage } from "@/components/legalPage"
import { DOCS_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Cookies",
  description: "Every cookie and bit of browser storage Daubs uses, and why.",
  alternates: { canonical: "/legal/cookies" },
}

const list = "list-disc space-y-2 pl-5 marker:text-ink-3"
const b = "font-semibold text-ink"

export default function CookiesPage() {

  return (
    <LegalPage
      title="Cookies"
      updated="5 December 2026"
      intro={
        <p>
          Cookies are small files a website keeps in your browser. Daubs uses as few as it can: none for ads, none that follow you to other sites.
          Here is every one, and what it&apos;s for.
        </p>
      }
      sections={[
        {
          id: "website",
          title: "On this website",
          body: (
            <ul className={list}>
              <li>
                <strong className={b}>No cookies.</strong> www.daubs.app doesn&apos;t set any.
              </li>
              <li>
                <strong className={b}>Your theme:</strong> if you switch between light and dark, your choice is saved in your browser&apos;s local
                storage, on your device only.
              </li>
              <li>
                <strong className={b}>Embedded content:</strong> the status badge in the footer comes from our status page, and a video, when there
                is one, from YouTube&apos;s privacy-enhanced mode, which stores nothing until you press play.
              </li>
            </ul>
          ),
        },
        {
          id: "app",
          title: "In the app",
          body: (
            <ul className={list}>
              <li>
                <strong className={b}>Signing in (always on):</strong> a session cookie whose name starts with <code>daubs.</code> keeps you signed in
                at dash.daubs.app. Daubs can&apos;t work without it. It&apos;s removed when you sign out.
              </li>
              <li>
                <strong className={b}>Your app settings:</strong> your theme and privacy choices are saved in your browser&apos;s local storage.
              </li>
              <li>
                <strong className={b}>Analytics (your choice):</strong> unless you pick <em>Nothing</em>, PostHog keeps a random ID in a cookie and
                in local storage (names start with <code>ph_</code>) to count visits and see which features get used. With <em>Nothing</em>, PostHog
                isn&apos;t loaded at all.
              </li>
              <li>
                <strong className={b}>Error reports:</strong> Sentry sets no cookies.
              </li>
            </ul>
          ),
        },
        {
          id: "choices",
          title: "Your choices",
          body: (
            <>
              <p>
                Choose how much analytics gets in <strong className={b}>Settings =&gt; Privacy &amp; Data</strong>, down to nothing. The change applies
                straight away. <A href={`${DOCS_URL}/account/privacy-and-data`}>Every level is explained in the docs</A>.
              </p>
              <p>You can also delete cookies in your browser&apos;s settings. Deleting the session cookie signs you out.</p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this page",
          body: <p>When we add or change a cookie, this page and the date at the top change too.</p>,
        },
      ]}
    />
  )
}