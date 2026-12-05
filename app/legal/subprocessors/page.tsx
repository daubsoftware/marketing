import type { Metadata } from "next"
import { A, LegalPage } from "@/components/legalPage"

export const metadata: Metadata = {
  title: "Subprocessors",
  description: "The services that process data for Daubs, what each one does and what it gets.",
  alternates: { canonical: "/legal/subprocessors" },
}

const ROWS: { name: string, does: string, gets: string }[] = [
  { name: "DeepSeek", does: "AI replies, for Daubs that run on DeepSeek", gets: "That Daub's conversation" },
  { name: "Anthropic", does: "AI replies, for Daubs that run on Claude", gets: "That Daub's conversation" },
  { name: "Tavily", does: "Web search and opening pages", gets: "Search terms and page addresses" },
  { name: "E2B", does: "Running code in a sandbox that's deleted right after", gets: "The code a Daub runs and the data it works on" },
  { name: "Cloudflare", does: "Storing files and profile pictures", gets: "Files you attach and your profile picture" },
  { name: "Resend", does: "Sign-in codes and other emails", gets: "Your email address and the email itself" },
  { name: "PostHog", does: "Analytics, as you set them", gets: "How the app is used. Never your messages" },
  { name: "Sentry", does: "Error reports, as you set them", gets: "What went wrong and where. Never your messages" },
]

export default function SubprocessorsPage() {

  return (
    <LegalPage
      title="Subprocessors"
      updated="5 December 2026"
      intro={
        <p>
          These services process data for us, only to run Daubs. Each gets only what its job needs. How we handle your data overall is in the{" "}
          <A href="/legal/privacy">Privacy Policy</A>.
        </p>
      }
      sections={[
        {
          id: "list",
          title: "Who they are",
          body: (
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
                <caption className="sr-only">Subprocessors, what each does and what it gets</caption>
                <thead className="bg-surface-2 text-[14px] text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Service
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      What it does
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      What it gets
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {ROWS.map((r) => (
                    <tr key={r.name}>
                      <th scope="row" className="px-4 py-3 font-semibold text-ink">
                        {r.name}
                      </th>
                      <td className="px-4 py-3">{r.does}</td>
                      <td className="px-4 py-3">{r.gets}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: "accounts",
          title: "Accounts you connect",
          body: (
            <p>
              When you connect Gmail, Google Calendar or Google Drive, a Daub reads from and writes to that account at Google, only in a conversation
              where you ask it to. Google is the provider of that account, not our processor. Proton Mail works on your computer through the desktop
              app and Proton Mail Bridge.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this list",
          body: <p>Before we add a service that gets personal data, we update this page and the date at the top.</p>,
        },
      ]}
    />
  )
}