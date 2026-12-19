import type { Metadata } from "next"
import { PricingPageContent } from "@/components/pricingPage"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every plan has every tool. Compare the daily limits of Pro, Ultra and Max.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {

  return <PricingPageContent />

}