import type { Metadata } from "next"
import { BlogsPageContent } from "@/components/blogsPage"
import { BLOG_POSTS } from "@/lib/blogs"

export const metadata: Metadata = {
  title: "Blogs",
  description: "Product updates and news from the Daubs team.",
  alternates: { canonical: "/blogs" },
}

export default function BlogsPage() {

  return <BlogsPageContent posts={BLOG_POSTS} />

}