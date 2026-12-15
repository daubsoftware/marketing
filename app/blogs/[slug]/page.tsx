import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogArtwork } from "@/components/blogArtwork"
import { cx } from "@/components/ui"
import { BLOG_POSTS, getBlogPost, type BlogFigure } from "@/lib/blogs"

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

function Rich({ text }: { text: string }) {

  const parts: React.ReactNode[] = []
  let last = 0

  for (const m of text.matchAll(LINK)) {

    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(
      <a
        key={m.index}
        href={m[2]}
        className="focus-ring rounded-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-ink"
      >
        {m[1]}
      </a>,
    )
    last = m.index + m[0].length

  }

  if (last < text.length) parts.push(text.slice(last))

  return <>{parts}</>

}

function Figure({ figure }: { figure: BlogFigure }) {

  const caption = (
    <figcaption className="mt-3 text-center text-[14px] text-ink-2 text-pretty">
      {figure.caption && <>{figure.caption} </>}
      <span className="whitespace-nowrap">(UI subject to change)</span>
    </figcaption>
  )

  if (figure.kind === "phones") {

    return (
      <figure className="pt-2">
        <div className={cx("flex justify-center", figure.images.length > 2 ? "gap-2.5 sm:gap-4" : "gap-4 sm:gap-6")}>
          {figure.images.map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className={cx(
                "h-auto max-w-[260px] rounded-[22px] border border-line bg-surface shadow-[0_1px_2px_oklch(0_0_0/0.04),0_12px_32px_-12px_oklch(0_0_0/0.18)] sm:rounded-[28px]",
                figure.images.length > 2 ? "w-[32%]" : "w-[44%]",
              )}
            />
          ))}
        </div>
        {caption}
      </figure>
    )

  }

  return (
    <figure className="space-y-4 pt-2 lg:-mx-24">
      {figure.images.map((img) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-xl border border-line bg-surface shadow-[0_1px_2px_oklch(0_0_0/0.04),0_16px_40px_-16px_oklch(0_0_0/0.2)]"
        />
      ))}
      {caption}
    </figure>
  )

}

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

        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 text-[14px] text-ink-2">
          <span className="font-medium text-ink">{post.author}</span>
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
                  <Rich text={p} />
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2.5 pl-5 text-[16px] leading-[1.7] text-ink-2 marker:text-ink-3 sm:text-[17px]">
                  {section.bullets.map((b) => (
                    <li key={b}><Rich text={b} /></li>
                  ))}
                </ul>
              )}
              {section.figure && <Figure figure={section.figure} />}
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