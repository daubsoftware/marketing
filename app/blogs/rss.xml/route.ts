import { BLOG_POSTS } from "@/lib/blogs"
import { SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

function escapeXml(value: string): string {

  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")

}

export function GET() {

  const items = BLOG_POSTS.map((post) => {

    const url = `${SITE_URL}/blogs/${post.slug}`
    const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString()

    return [
      "    <item>",
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
      `      <description>${escapeXml(post.excerpt)}</description>`,
      "    </item>",
    ].join("\n")

  }).join("\n")

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    "    <title>Daubs Blogs</title>",
    `    <link>${escapeXml(`${SITE_URL}/blogs`)}</link>`,
    "    <description>Updates and posts from Daubs.</description>",
    items,
    "  </channel>",
    "</rss>",
  ].join("\n")

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
    },
  })
}