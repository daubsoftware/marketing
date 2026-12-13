import type { Metadata } from "next"
import { A, LegalPage } from "@/components/legalPage"
import { CONTACT_EMAIL, DOCS_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Daubs keeps about you, where it goes, and how to download or delete it.",
  alternates: { canonical: "/legal/privacy" },
}

const list = "list-disc space-y-2 pl-5 marker:text-ink-3"

export default function PrivacyPage() {

  return (
    <LegalPage
      title="Privacy Policy"
      updated="5 December 2026"
      intro={
        <p>
          This page covers www.daubs.app and the Daubs app at dash.daubs.app, run by Daubs Software (“we”, “us”). In short: we keep what we need to run your Daubs, your conversations
          never go to analytics or error reports, and you can download or delete your data.
        </p>
      }
      sections={[
        {
          id: "what-we-keep",
          title: "What we keep",
          body: (
            <ul className={list}>
              <li>
                <strong className="font-semibold text-ink">Waitlist:</strong> your email and which form you used. We use it to tell you when your spot
                opens, and for nothing else.
              </li>
              <li>
                <strong className="font-semibold text-ink">Your account:</strong> name, email, username, profile picture, the interests and reply
                style you pick, your privacy choices and your plan.
              </li>
              <li>
                <strong className="font-semibold text-ink">Your Daubs and conversations:</strong> the Daubs you make, your messages and their replies,
                the steps a Daub took (searches, pages it opened, code it ran), and the text taken from files you attach. These are kept with your
                account so they sync across your devices.
              </li>
              <li>
                <strong className="font-semibold text-ink">This website</strong> uses no analytics and no advertising cookies. It only remembers your
                light or dark theme, on your own device.
              </li>
            </ul>
          ),
        },
        {
          id: "replies",
          title: "How a reply is made",
          body: (
            <>
              <p>
                To write a reply, a Daub&apos;s conversation is sent to the AI model that Daub runs on: DeepSeek or Anthropic (Claude). Nothing else
                about you goes with it.
              </p>
              <p>
                When a Daub uses a tool, the tool gets only what it needs: search terms go to our search provider, code runs in a sealed sandbox
                that is deleted right after, and a page address goes to the page it opens.
              </p>
              <p>
                If you connect a Google account (Gmail, Calendar, Drive), we keep its access encrypted and a Daub uses it only in a conversation
                where you ask it to. Daubs&apos; use of information received from Google APIs adheres to the{" "}
                <A href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</A>, including the
                Limited Use requirements.
              </p>
            </>
          ),
        },
        {
          id: "diagnostics",
          title: "Analytics and error reports",
          body: (
            <>
              <p>
                In the app we measure how Daubs is used (PostHog) and collect reports when something breaks (Sentry). Your messages and replies are
                never part of either.
              </p>
              <p>
                You choose how much each one gets in <strong className="font-semibold text-ink">Settings =&gt; Privacy &amp; Data</strong>, down to
                nothing. Replays of a session, when on, hide what you type and your personal details.{" "}
                <A href={`${DOCS_URL}/account/privacy-and-data`}>See every level in the docs</A>.
              </p>
            </>
          ),
        },
        {
          id: "who-else",
          title: "Who else handles it",
          body: (
            <>
              <p>We don&apos;t sell your data or use it for ads. These services process it for us, only to run Daubs:</p>
              <ul className={list}>
                <li>DeepSeek and Anthropic: AI replies</li>
                <li>Tavily: web search and opening pages</li>
                <li>E2B: running code</li>
                <li>Cloudflare: storing files and profile pictures</li>
                <li>Resend: sign-in codes and other emails</li>
                <li>PostHog and Sentry: analytics and error reports, as you set them</li>
              </ul>
              <p>
                The full list, with what each one gets, is on the <A href="/legal/subprocessors">Subprocessors</A> page. Cookies are explained on the{" "}
                <A href="/legal/cookies">Cookies</A> page.
              </p>
            </>
          ),
        },
        {
          id: "your-data",
          title: "Download or delete your data",
          body: (
            <ul className={list}>
              <li>
                <strong className="font-semibold text-ink">Download:</strong> Settings =&gt; Your data =&gt; Download my data gives you everything on your
                account in one file.
              </li>
              <li>
                <strong className="font-semibold text-ink">Delete your chats:</strong> Settings =&gt; Delete all chats removes every conversation. Your
                account and Daubs stay.
              </li>
              <li>
                <strong className="font-semibold text-ink">Delete everything:</strong> write to <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>{" "}
                from your account&apos;s email and we&apos;ll delete your account and all its data. The same goes for leaving the waitlist.
              </li>
            </ul>
          ),
        },
        {
          id: "how-long",
          title: "How long we keep it",
          body: (
            <p>
              As long as your account exists, or until you delete it. Waitlist emails are kept until you get your spot or ask us to remove yours.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this page",
          body: <p>When this page changes, the date at the top changes too. If a change matters for how we use your data, we&apos;ll email you first.</p>,
        },
      ]}
    />
  )
}