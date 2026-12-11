import type { BlogArt } from "@/lib/blogs"
import { cx } from "@/components/ui"

const ASCII_LEFT = [
  "........++..",
  ".....--+....",
  "-++--+..+-++",
  "...+-+++.-++",
  "...-+.....++",
  "......-++--+",
  "-+...--+..++",
]

const ASCII_RIGHT = [
  "............",
  "......+-+...",
  "............",
  "........--+.",
  "............",
  ".+-+++......",
  "............",
]

function WireCard({
  hero,
  className,
}: {
  hero: boolean
  className?: string
}) {

  return (
    <div
      className={cx(
        "rounded-lg border border-line-strong bg-page/65 transition-transform duration-200 motion-reduce:transition-none",
        hero ? "h-44 w-32 p-3.5 sm:h-64 sm:w-48 sm:p-5" : "h-24 w-16 p-2 sm:h-28 sm:w-20",
        className,
      )}
    >
      <span className={cx("block rounded-[2px] border border-line-strong", hero ? "size-3.5 sm:size-4" : "size-2.5")} />
      {hero && (
        <div className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
          <span className="block h-1.5 w-3/4 rounded-full bg-line-strong/80" />
          <span className="block h-1.5 w-full rounded-full bg-line/90" />
          <span className="block h-1.5 w-5/6 rounded-full bg-line/90" />
          <span className="block h-1.5 w-2/3 rounded-full bg-line/80" />
        </div>
      )}
    </div>
  )

}

export function BlogArtwork({
  art,
  size = "card",
  className,
}: {
  art: BlogArt
  size?: "card" | "hero"
  className?: string
}) {

  const hero = size === "hero"

  return (
    <div
      aria-hidden
      className={cx(
        "relative grid aspect-[16/10] w-full place-items-center overflow-hidden rounded-xl border border-line bg-surface-2 transition-colors duration-200 group-hover:border-line-strong",
        className,
      )}
    >
      {art === "cards" ? (
        <div className={cx("flex items-center justify-center px-6", hero ? "gap-4 sm:gap-6" : "gap-3")}>
          <WireCard
            hero={hero}
            className="group-hover:-translate-y-0.5 group-hover:-rotate-2"
          />
          <WireCard
            hero={hero}
            className="rotate-3 bg-page/85 group-hover:-translate-y-1 group-hover:rotate-1"
          />
          <WireCard
            hero={hero}
            className="group-hover:-translate-y-0.5 group-hover:rotate-2"
          />
        </div>
      ) : (
        <div
          className={cx(
            "select-none px-5 font-mono leading-[1.45] tracking-[0.16em] text-ink-3 transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none",
            hero ? "text-[13px] sm:text-[18px]" : "text-[10px] sm:text-[11px]",
          )}
        >
          {ASCII_LEFT.map((left, i) => (
            <div key={i} className="flex items-center whitespace-pre">
              <span>{left}</span>
              <span className={cx("inline-block w-px bg-line-strong", hero ? "mx-3 h-4 sm:mx-4 sm:h-5" : "mx-2 h-3.5")} />
              <span>{ASCII_RIGHT[i]}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}