import type { Metadata } from "next"
import { A, LegalPage } from "@/components/legalPage"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Data Processing Agreement (DPA)",
  description: "How Daubs processes personal data on your behalf when you use it for work, under the GDPR and UK GDPR.",
  alternates: { canonical: "/legal/dpa" },
}

const list = "list-disc space-y-2 pl-5 marker:text-ink-3"
const b = "font-semibold text-ink"

export default function DpaPage() {

  return (
    <LegalPage
      title="Data Processing Agreement (DPA)"
      updated="5 December 2026"
      intro={
        <>
          <p>
            If you use Daubs for work, your conversations can hold personal data about other people: customers, colleagues, students. For that
            data, you decide why it&apos;s processed and we process it for you. This agreement sets out how, as Article 28 of the GDPR and the UK
            GDPR require.
          </p>
          <p className="mt-4">
            It&apos;s part of the <A href="/legal/terms">Terms of Service</A> and applies as soon as you accept them, so there&apos;s nothing to
            sign. If your organization needs a signed copy, write to <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>.
          </p>
        </>
      }
      sections={[
        {
          id: "roles",
          title: "Who does what",
          body: (
            <>
              <p>
                <strong className={b}>You</strong> are the controller of the personal data you put into Daubs: in messages, files you attach and
                accounts you connect. <strong className={b}>We</strong>, Daubs Software, are your processor for that data.
              </p>
              <p>
                For your own account details, sign-in, analytics and error reports, we decide how the data is used, so we&apos;re the controller.
                That part is covered by the <A href="/legal/privacy">Privacy Policy</A>, not this agreement.
              </p>
            </>
          ),
        },
        {
          id: "details",
          title: "What we process",
          body: (
            <ul className={list}>
              <li>
                <strong className={b}>Purpose:</strong> running Daubs for you: writing replies, using the tools you turn on, keeping your conversations
                and syncing them across your devices.
              </li>
              <li>
                <strong className={b}>Kinds of data:</strong> whatever you or the people you work with put into a conversation, the text taken from
                attached files, and what a Daub reads in accounts you connect (email, calendar events, files).
              </li>
              <li>
                <strong className={b}>Whose data:</strong> you, and anyone your conversations are about or who appears in the accounts you connect.
              </li>
              <li>
                <strong className={b}>Special categories:</strong> Daubs isn&apos;t built for health, biometric or similar sensitive data. Don&apos;t
                put it in unless you have a legal basis to.
              </li>
              <li>
                <strong className={b}>How long:</strong> for as long as you use Daubs, until you delete the data or your account.
              </li>
            </ul>
          ),
        },
        {
          id: "instructions",
          title: "Your instructions",
          body: (
            <>
              <p>
                We process this data only to run Daubs for you, as you direct through the app: the Daubs you make, the tools and accounts you turn
                on, your settings and what you ask. We don&apos;t sell it, use it for ads, or use it for anything of our own.
              </p>
              <p>
                If the law makes us process it in another way, we&apos;ll tell you first, unless the law forbids that. If we think an instruction
                breaks data protection law, we&apos;ll tell you and won&apos;t follow it.
              </p>
            </>
          ),
        },
        {
          id: "security",
          title: "Keeping it safe",
          body: (
            <>
              <p>We protect the data with measures that fit the risk, including:</p>
              <ul className={list}>
                <li>encrypted connections (TLS) for everything sent to and from Daubs</li>
                <li>access to connected accounts kept encrypted (AES-256-GCM), and used only in a conversation where you ask for it</li>
                <li>code a Daub runs in a sealed sandbox that&apos;s deleted right after</li>
                <li>your conversations kept out of analytics and error reports</li>
                <li>encrypted backups, so the data can be restored if something fails</li>
                <li>access limited to the people who need it to run Daubs, who are bound to keep it confidential</li>
              </ul>
            </>
          ),
        },
        {
          id: "subprocessors",
          title: "Subprocessors",
          body: (
            <>
              <p>
                You allow us to use the services on the <A href="/legal/subprocessors">Subprocessors</A> page. Each one gets only what its job needs,
                and we hold each to data protection terms that protect the data at least as well as this agreement. We stay responsible to you for
                what they do.
              </p>
              <p>
                Before we add a service that gets personal data, we update that page. If you object for a data protection reason, write to us within
                30 days and we&apos;ll work out a fix. If we can&apos;t, you can stop using Daubs and we&apos;ll delete your data.
              </p>
            </>
          ),
        },
        {
          id: "transfers",
          title: "Data leaving the EEA and UK",
          body: (
            <p>
              Some subprocessors are outside the EEA and the UK. Where data goes to a country without an adequacy decision, we rely on the European
              Commission&apos;s Standard Contractual Clauses, the UK Addendum to them, or another lawful transfer mechanism. You choose per Daub which
              AI model it runs on, and so which AI provider gets its conversations.
            </p>
          ),
        },
        {
          id: "help",
          title: "Helping you meet your duties",
          body: (
            <>
              <p>
                When people ask to see, correct or delete their data, the app does most of it: you can download everything on your account, delete
                conversations, and remove what a Daub remembers. For anything else, we&apos;ll help within a reasonable time.
              </p>
              <p>
                We&apos;ll also give you the information you reasonably need for a data protection impact assessment or for talking to a
                supervisory authority.
              </p>
            </>
          ),
        },
        {
          id: "breaches",
          title: "If something goes wrong",
          body: (
            <p>
              If we become aware of a breach that affects your data, we&apos;ll tell you without undue delay at your account&apos;s email, with
              what we know: what happened, what data is involved, what it could mean and what we&apos;re doing about it. We&apos;ll add details as we
              learn them.
            </p>
          ),
        },
        {
          id: "end",
          title: "When you leave",
          body: (
            <p>
              You can download your data at any time. When you delete your account, we delete the data this agreement covers, unless the law makes
              us keep it. Copies in our encrypted backups are removed as those backups are replaced.
            </p>
          ),
        },
        {
          id: "audits",
          title: "Checking we keep our word",
          body: (
            <p>
              On request, we&apos;ll give you the information you need to see that we meet this agreement. If that isn&apos;t enough, you or an
              independent auditor bound to confidentiality can audit us, with 30 days&apos; notice, at your cost and at most once a year, unless a
              breach or a supervisory authority calls for more.
            </p>
          ),
        },
        {
          id: "terms",
          title: "How this fits with the Terms",
          body: (
            <p>
              This agreement lasts as long as we process data for you. Liability is as set out in the Terms of Service. If the Terms and this
              agreement disagree about personal data, this agreement wins.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this agreement",
          body: <p>When this agreement changes, the date at the top changes too. We won&apos;t make a change that lowers the protection it gives your data.</p>,
        },
      ]}
    />
  )
}