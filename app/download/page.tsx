import type { Metadata } from "next"
import { DownloadPageContent } from "@/components/downloadPage"
import { latestDesktop } from "@/lib/release"

export const metadata: Metadata = {
  title: "Download",
  description: "Daubs for Windows, macOS, Linux, iOS and Android, or right in your browser.",
  alternates: { canonical: "/download" },
}

export const revalidate = 900

export default async function DownloadPage() {

  return <DownloadPageContent release={await latestDesktop()} />

}