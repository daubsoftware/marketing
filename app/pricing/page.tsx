import type { Metadata } from "next"
import { PricingPageContent } from "@/components/pricingPage"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every plan gets every Daub and every tool. Compare the daily allowances of Pro, Ultra and Max.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {

  return <PricingPageContent />

}