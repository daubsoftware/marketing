import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/download`, changeFrequency: "monthly", priority: 0.7 },
    ...["privacy", "terms", "cookies", "acceptable-use", "subprocessors", "dpa"].map((p) => ({
      url: `${SITE_URL}/legal/${p}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ]

}