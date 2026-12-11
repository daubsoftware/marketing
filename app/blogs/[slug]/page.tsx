import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogArtwork } from "@/components/blogArtwork"
import { BLOG_POSTS, getBlogPost } from "@/lib/blogs"

export const dynamicParams = false

export function generateStaticParams() {

  return BLOG_POSTS.map((post) => ({ slug: post.slug }))

}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {

  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      url: `/blogs/${post.slug}`,
    },
  }

}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {

  const { slug } = await params
  const index = BLOG_POSTS.findIndex((p) => p.slug === slug)
  const post = index >= 0 ? BLOG_POSTS[index] : undefined

  if (!post) notFound()

  const prev = index > 0 ? BLOG_POSTS[index - 1] : null
  const next = index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null

  return (
    <article className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 sm:pb-32 sm:pt-36">
      <header className="mx-auto max-w-4xl text-center">
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-[14px] text-ink-2">
          <a href="/blogs" className="focus-ring inline-flex min-h-10 items-center rounded px-1.5 transition-colors duration-150 hover:text-ink">
            Blogs
          </a>
          <span aria-hidden className="text-ink-3">/</span>
          <span>{post.category}</span>
        </nav>

        <h1 className="mx-auto mt-4 max-w-3xl text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-ink sm:text-[52px]">
          {post.title}
        </h1>

        <BlogArtwork art={post.art} size="hero" className="mt-10" />

        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 text-[14px] text-ink-2">
          <span>{post.author}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedAt}>{post.fullDate}</time>
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-[650px]">
        <p className="text-[18px] italic leading-[1.65] text-ink-2 sm:text-[19px]">{post.excerpt}</p>

        <div className="mt-10 space-y-9">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[24px]">{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[16px] leading-[1.7] text-ink-2 sm:text-[17px]">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2.5 pl-5 text-[16px] leading-[1.7] text-ink-2 marker:text-ink-3 sm:text-[17px]">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {(prev || next) && (
          <nav aria-label="More posts" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <a
                href={`/blogs/${prev.slug}`}
                className="focus-ring group rounded-xl border border-line bg-surface p-5 transition-colors duration-150 hover:border-line-strong"
              >
                <span className="text-[13px] font-medium text-ink-2">Newer</span>
                <span className="mt-1 block text-[16px] font-semibold leading-snug text-ink group-hover:underline group-hover:underline-offset-4">
                  {prev.title}
                </span>
              </a>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next && (
              <a
                href={`/blogs/${next.slug}`}
                className="focus-ring group rounded-xl border border-line bg-surface p-5 text-left transition-colors duration-150 hover:border-line-strong sm:text-right"
              >
                <span className="text-[13px] font-medium text-ink-2">Older</span>
                <span className="mt-1 block text-[16px] font-semibold leading-snug text-ink group-hover:underline group-hover:underline-offset-4">
                  {next.title}
                </span>
              </a>
            )}
          </nav>
        )}
      </div>
    </article>
  )
}