import type { MetadataRoute } from "next"
import { BLOG_POSTS } from "@/lib/blogs"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {

  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/download`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blogs`, changeFrequency: "weekly", priority: 0.8 },
    ...BLOG_POSTS.map((p) => ({
      url: `${SITE_URL}/blogs/${p.slug}`,
      lastModified: p.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...["privacy", "terms", "cookies", "acceptable-use", "subprocessors", "dpa"].map((p) => ({
      url: `${SITE_URL}/legal/${p}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ]
}