import type { Metadata } from "next"
import { A, LegalPage } from "@/components/legalPage"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The rules for using Daubs.",
  alternates: { canonical: "/legal/terms" },
}

const list = "list-disc space-y-2 pl-5 marker:text-ink-3"

export default function TermsPage() {

  return (
    <LegalPage
      title="Terms of Service"
      updated="5 December 2026"
      intro={
        <p>
          These terms are between you and Daubs Software (“we”, “us”) and apply when you use Daubs: this website and the app at dash.daubs.app. By making an account you agree to them. How we handle
          your data is in the <A href="/legal/privacy">Privacy Policy</A>.
        </p>
      }
      sections={[
        {
          id: "early-access",
          title: "Early access",
          body: (
            <p>
              Daubs is new and opens to people from the waitlist a group at a time. Features, limits and plans may change while we build it. When a
              change affects what you pay or what happens to your data, we&apos;ll tell you before it applies.
            </p>
          ),
        },
        {
          id: "account",
          title: "Your account",
          body: (
            <p>
              You need to be at least 16 to use Daubs. Keep access to your email safe, since that&apos;s how you sign in. You&apos;re responsible
              for what happens in your account.
            </p>
          ),
        },
        {
          id: "your-content",
          title: "What you make is yours",
          body: (
            <p>
              Your messages, files, Daubs and the replies you get belong to you. You let us store and process them only to run Daubs for you: to
              write replies, use the tools you turn on and keep your history in sync.
            </p>
          ),
        },
        {
          id: "ai",
          title: "Check what matters",
          body: (
            <p>
              Daubs write with AI models, which can be wrong or out of date. Check anything important before you rely on it, especially medical,
              legal or financial matters.
            </p>
          ),
        },
        {
          id: "fair-use",
          title: "Fair use",
          body: (
            <>
              <p>Don&apos;t use Daubs to:</p>
              <ul className={list}>
                <li>break the law or someone else&apos;s rights</li>
                <li>harm, harass or deceive people</li>
                <li>create malware or attack other systems</li>
                <li>get around plan limits or overload the service</li>
              </ul>
              <p>
                If an account does, we may limit or close it. The details are in the <A href="/legal/acceptable-use">Acceptable Use Policy</A>.
              </p>
            </>
          ),
        },
        {
          id: "plans",
          title: "Plans and payment",
          body: (
            <p>
              Daubs is in beta and open only to beta testers, who get the Max plan and don&apos;t pay while it lasts. There&apos;s no free plan: Pro, Ultra and Max
              and their limits are on the <A href="/pricing">Pricing</A> page, but they aren&apos;t on sale yet. Before
              they are, these terms will say how paying, renewing and cancelling work.
            </p>
          ),
        },
        {
          id: "ending",
          title: "Leaving",
          body: (
            <p>
              You can stop using Daubs at any time. Download your data first if you want a copy, then ask us at{" "}
              <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A> to delete your account.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Our responsibility",
          body: (
            <p>
              We work to keep Daubs running and your data safe, but we provide it as it is, without a guarantee that it will always be available or
              error-free. To the extent the law allows, we aren&apos;t liable for indirect losses from using it. Nothing here limits rights you have
              under consumer law.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to these terms",
          body: <p>When these terms change, the date at the top changes too. For important changes we&apos;ll email you before they apply.</p>,
        },
      ]}
    />
  )
}