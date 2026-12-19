import { existsSync } from "node:fs"
import path from "node:path"
import type { NextConfig } from "next"

const monorepoRoot = path.join(import.meta.dirname, "..")

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["postgres"],
  ...(existsSync(path.join(monorepoRoot, "bun.lock")) ? { turbopack: { root: monorepoRoot } } : {}),
  async redirects() {

    return ["privacy", "terms", "cookies", "acceptable-use", "subprocessors", "dpa"].map((d) => ({
      source: `/${d}`,
      destination: `/legal/${d}`,
      permanent: true,
    }))
  },
  async headers() {

    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
        ],
      },
      { source: "/install", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
    ]

  },
}

export default nextConfig