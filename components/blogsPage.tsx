"use client"

import { MotionConfig, motion } from "framer-motion"
import { useMemo, useState } from "react"
import { BlogArtwork } from "@/components/blogArtwork"
import { Close, Rss } from "@/components/icons"
import { button, cx } from "@/components/ui"
import { BLOG_CATEGORIES, type BlogCategory, type BlogPost } from "@/lib/blogs"

type Filter = "All" | BlogCategory

const FILTERS: Filter[] = ["All", ...BLOG_CATEGORIES]
const ease = [0.2, 0.8, 0.2, 1] as const

export function BlogsPageContent({ posts }: { posts: BlogPost[] }) {

  const [category, setCategory] = useState<Filter>("All")
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {

    const q = query.trim().toLowerCase()

    return posts.filter((post) => {

      if (category !== "All" && post.category !== category) return false

      if (!q) return true

      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      )

    })

  }, [posts, category, query])

  const clear = () => {

    setCategory("All")
    setQuery("")

  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 sm:pb-32 sm:pt-36">
        <motion.h1
          className="text-[40px] font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[52px]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          Blogs
        </motion.h1>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter posts by category" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {FILTERS.map((item) => {

              const active = category === item

              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={cx(
                    "focus-ring inline-flex min-h-10 items-center rounded px-0.5 text-[14px] transition-colors duration-150",
                    active ? "font-semibold text-ink" : "font-normal text-ink-2 hover:text-ink",
                  )}
                >
                  {item}
                </button>
              )

            })}
          </div>

          <div className="flex items-center gap-1.5">
            <div className="relative flex-1 sm:flex-initial">
              <input
                type="text"
                role="searchbox"
                inputMode="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                aria-label="Search posts"
                className="h-10 w-full rounded-full border border-line bg-surface-2 pl-4 pr-9 text-[14px] text-ink placeholder:text-placeholder outline-none transition-[border-color,background-color] duration-150 focus-visible:border-line-strong sm:w-56"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="focus-ring absolute right-1.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-ink-2 transition-colors duration-150 hover:bg-surface-3 hover:text-ink"
                >
                  <Close className="size-3.5" />
                </button>
              )}
            </div>

            <div className="group relative">
              <a
                href="/blogs/rss.xml"
                aria-label="RSS feed"
                className="focus-ring grid size-10 place-items-center rounded-lg text-ink-2 transition-colors duration-150 hover:text-ink"
              >
                <Rss className="size-4" />
              </a>
              <span
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-raised px-2 py-1 text-[12px] font-medium text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                RSS feed
              </span>
            </div>
          </div>
        </div>

        {filtered.length > 0 ? (
          <ul className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, i) => (
              <motion.li
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * i, ease }}
              >
                <a href={`/blogs/${post.slug}`} className="focus-ring group block rounded-xl outline-offset-4">
                  <BlogArtwork art={post.art} />
                  <h2 className="mt-4 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors duration-150 group-hover:text-ink-hover">
                    {post.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-3 text-[15px] leading-relaxed text-ink-2">{post.excerpt}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-1.5 text-[13px] text-ink-2">
                    <span>{post.author}</span>
                    <span aria-hidden>·</span>
                    <time dateTime={post.publishedAt}>{post.date}</time>
                  </p>
                </a>
              </motion.li>
            ))}
          </ul>
        ) : posts.length === 0 ? (
          <div className="mt-12 py-16 text-center">
            <p className="text-[16px] font-medium text-ink">No posts yet.</p>
            <p className="mt-1.5 text-[14px] text-ink-2">New posts will appear here soon.</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="mt-12 py-16 text-center">
            <p className="text-[16px] font-medium text-ink">No posts yet.</p>
            <p className="mt-1.5 text-[14px] text-ink-2">New posts will appear here soon.</p>
          </div>
        ) : (
          <div className="mt-12 py-16 text-center">
            <p className="text-[16px] font-medium text-ink">No posts match your search.</p>
            <p className="mt-1.5 text-[14px] text-ink-2">Try another keyword or reset the category filter.</p>
            <button type="button" onClick={clear} className={button("secondary", "md", "mt-5")}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  )
}