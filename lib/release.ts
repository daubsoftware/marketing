export type DesktopRelease = {
  version: string
  url: string
  size: number
  page: string
}

const REPO = "daubsoftware/builds"

export async function latestDesktop(): Promise<DesktopRelease | null> {

  try {

    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "daubs-site" },
      next: { revalidate: 120 },
    })

    if (!res.ok) return null

    const list = (await res.json()) as { tag_name: string, draft: boolean, prerelease: boolean, html_url: string, assets: { name: string, size: number, browser_download_url: string }[] }[]

    for (const r of list) {

      if (r.draft || r.prerelease || !r.tag_name.startsWith("desktop-v")) continue

      const exe = r.assets.find((a) => /\.exe$/i.test(a.name))

      if (exe) return { version: r.tag_name.replace(/^desktop-v/, ""), url: exe.browser_download_url, size: exe.size, page: r.html_url }

    }

  } catch { }

  return null

}