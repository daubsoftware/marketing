export type BlogCategory = string
export type BlogArt = "cards" | "ascii"

export interface BlogSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  author: string
  publishedAt: string
  date: string
  fullDate: string
  readTime: string
  art: BlogArt
  sections: BlogSection[]
}

export const BLOG_POSTS: BlogPost[] = []

export const BLOG_CATEGORIES: BlogCategory[] = Array.from(new Set(BLOG_POSTS.map((p) => p.category)))

export function getBlogPost(slug: string): BlogPost | undefined {

  return BLOG_POSTS.find((p) => p.slug === slug)

}