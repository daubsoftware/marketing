import type { Metadata } from "next"
import { DownloadPageContent } from "@/components/downloadPage"

export const metadata: Metadata = {
  title: "Download",
  description: "Daubs for Windows, macOS, Linux, iOS and Android, or right in your browser.",
  alternates: { canonical: "/download" },
}

export default function DownloadPage() {

  return <DownloadPageContent />

}