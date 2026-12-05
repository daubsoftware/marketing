import type { Metadata } from "next"
import { A, LegalPage } from "@/components/legalPage"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description: "What you can't use Daubs for, and what happens if an account does.",
  alternates: { canonical: "/legal/acceptable-use" },
}

const list = "list-disc space-y-2 pl-5 marker:text-ink-3"

export default function AcceptableUsePage() {

  return (
    <LegalPage
      title="Acceptable Use Policy"
      updated="5 December 2026"
      intro={
        <p>
          Daubs is for getting things done: studying, work, planning, writing, code. This page lists what it can&apos;t be used for. It&apos;s part
          of the <A href="/legal/terms">Terms of Service</A>.
        </p>
      }
      sections={[
        {
          id: "harm",
          title: "Harm to people",
          body: (
            <ul className={list}>
              <li>Harassing, threatening, bullying or stalking anyone</li>
              <li>Content that sexualizes minors, in any form</li>
              <li>Encouraging violence, self-harm or terrorism</li>
              <li>Hateful content aimed at people for who they are</li>
            </ul>
          ),
        },
        {
          id: "deception",
          title: "Deception",
          body: (
            <ul className={list}>
              <li>Fraud, scams, phishing or impersonating someone</li>
              <li>Spam, including emails a Daub drafts in your connected accounts</li>
              <li>Passing off AI-written text as a person&apos;s where that misleads someone, like a fake review</li>
            </ul>
          ),
        },
        {
          id: "security",
          title: "Security and the law",
          body: (
            <ul className={list}>
              <li>Writing or running malware, or attacking other systems, including through the code a Daub runs</li>
              <li>Getting into accounts or data that aren&apos;t yours</li>
              <li>Breaking the law or someone else&apos;s rights, such as copyright or privacy</li>
            </ul>
          ),
        },
        {
          id: "service",
          title: "The service itself",
          body: (
            <ul className={list}>
              <li>Getting around plan limits, for example with several accounts</li>
              <li>Overloading Daubs, or scraping it with automated tools</li>
              <li>Reselling access, or sharing one account between several people</li>
              <li>Trying to make a Daub ignore its safety rules</li>
            </ul>
          ),
        },
        {
          id: "advice",
          title: "Important decisions",
          body: (
            <p>
              Daubs can be wrong. Don&apos;t rely on one alone for medical, legal or financial decisions, or for anything where a mistake could hurt
              someone. Check with a professional.
            </p>
          ),
        },
        {
          id: "enforcement",
          title: "If an account breaks these rules",
          body: (
            <>
              <p>
                Depending on how serious it is, we may warn you, limit a feature, or suspend or close the account. Where the law requires it, we report
                to the authorities.
              </p>
              <p>
                To report misuse, or if you think we got it wrong, write to <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>.
              </p>
            </>
          ),
        },
      ]}
    />
  )
}