import { Play } from "@/components/icons"
import { YOUTUBE_ID } from "@/lib/site"

export function Video() {

  return (
    <section aria-label="Daubs in a video" id="video" className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 sm:pb-32 sm:pt-12">
      <div data-reveal className="relative aspect-video overflow-hidden rounded-[28px] border border-line bg-surface-2">
        {YOUTUBE_ID ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?rel=0`}
            title="Daubs in a video"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <>
            <div
              aria-hidden
              className="dot-screen absolute inset-0 text-ink/15"
              style={{
                maskImage: "radial-gradient(ellipse 60% 70% at 50% 50%, black 0%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 50% 50%, black 0%, transparent 100%)",
              }}
            />
            <div className="absolute inset-0 grid place-items-center">
              <div className="flex flex-col items-center gap-4 text-center">
                <span aria-hidden className="elev-2 grid size-16 place-items-center rounded-full bg-raised text-ink sm:size-20">
                  <Play className="ml-1 size-7 sm:size-8" />
                </span>
                <p className="text-[15px] font-medium text-ink-2">Video coming soon</p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}