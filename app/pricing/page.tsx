import type { Metadata } from "next"
import { PricingPageContent } from "@/components/pricingPage"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Free to start, with every Daub and every tool. Compare the daily allowances of Free, Pro and Ultra.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {

  return <PricingPageContent />

}