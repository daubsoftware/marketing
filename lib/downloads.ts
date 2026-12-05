export type PlatformId = "windows" | "macos" | "linux" | "ios" | "android"

export type Platform = {
  id: PlatformId
  name: string
  kind: "desktop" | "mobile"
  detail: string
  action: string
  href: string
}

// set a link once that app is out
export const PLATFORMS: Platform[] = [
  {
    id: "windows",
    name: "Windows",
    kind: "desktop",
    detail: "A portable app or installer.",
    action: "Download for Windows",
    href: process.env.NEXT_PUBLIC_DOWNLOAD_WINDOWS ?? "",
  },
  {
    id: "macos",
    name: "macOS",
    kind: "desktop",
    detail: "For MacBook, iMac and Mac Mini.",
    action: "Download for Mac",
    href: process.env.NEXT_PUBLIC_DOWNLOAD_MACOS ?? "",
  },
  {
    id: "linux",
    name: "Linux",
    kind: "desktop",
    detail: "AppImage or a .deb package.",
    action: "Download for Linux",
    href: process.env.NEXT_PUBLIC_DOWNLOAD_LINUX ?? "",
  },
  {
    id: "ios",
    name: "iOS",
    kind: "mobile",
    detail: "For iPhone, iPhone Duo & iPad.",
    action: "Get it on the App Store",
    href: process.env.NEXT_PUBLIC_DOWNLOAD_IOS ?? "",
  },
  {
    id: "android",
    name: "Android",
    kind: "mobile",
    detail: "For Android phones and tablets.",
    action: "Get it on Google Play",
    href: process.env.NEXT_PUBLIC_DOWNLOAD_ANDROID ?? "",
  },
]

export function detectPlatform(): PlatformId | null {

  const ua = navigator.userAgent

  if (/android/i.test(ua)) return "android"
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios"
  if (/windows/i.test(ua)) return "windows"
  if (/macintosh|mac os x/i.test(ua)) return "macos"
  if (/linux|x11/i.test(ua) && !/cros/i.test(ua)) return "linux"

  return null

}