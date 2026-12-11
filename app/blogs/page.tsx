import type { Metadata } from "next"
import { BlogsPageContent } from "@/components/blogsPage"
import { BLOG_POSTS } from "@/lib/blogs"

export const metadata: Metadata = {
  title: "Blogs",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  alternates: { canonical: "/blogs" },
}

export default function BlogsPage() {

  return <BlogsPageContent posts={BLOG_POSTS} />

}