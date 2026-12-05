import { addToWaitlist, normalizeEmail, normalizeSource } from "@/lib/waitlist"

const MAX_BODY_BYTES = 4096
const RATE_WINDOW_MS = 60_000
const RATE_LIMIT = 20
const RATE_MAX_KEYS = 2000

const NO_STORE = { "cache-control": "no-store" }

type RateBucket = { count: number, resetAt: number }
const rateBuckets = new Map<string, RateBucket>()

function json(body: unknown, status: number, headers?: HeadersInit) {

  return Response.json(body, { status, headers: { ...NO_STORE, ...headers } })

}

function getClientIp(request: Request): string {

  const forwarded = request.headers.get("x-forwarded-for")

  if (forwarded) {

    const first = forwarded.split(",")[0]?.trim()

    if (first) return first

  }

  return request.headers.get("x-real-ip")?.trim() || "unknown"

}

function isRateLimited(ip: string, now = Date.now()): boolean {

  if (rateBuckets.size >= RATE_MAX_KEYS) {

    for (const [k, bucket] of rateBuckets) {

      if (bucket.resetAt <= now) rateBuckets.delete(k)

    }

    if (rateBuckets.size >= RATE_MAX_KEYS) rateBuckets.clear()

  }

  const existing = rateBuckets.get(ip)

  if (!existing || existing.resetAt <= now) {

    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false

  }

  existing.count += 1
  return existing.count > RATE_LIMIT

}

async function readPayload(request: Request): Promise<
  | { ok: true, data: Record<string, unknown> }
  | { ok: false, status: 400 | 413, error: string, code: string }
> {

  const declaredLength = Number(request.headers.get("content-length") ?? "0")

  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {

    return { ok: false, status: 413, error: "Request body is too large.", code: "payload_too_large" }

  }

  let raw: string

  try {

    raw = await request.text()

  } catch {

    return { ok: false, status: 400, error: "Invalid request body.", code: "invalid_body" }

  }

  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {

    return { ok: false, status: 413, error: "Request body is too large.", code: "payload_too_large" }

  }

  try {

    const parsed: unknown = JSON.parse(raw)

    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {

      return { ok: false, status: 400, error: "Invalid JSON payload.", code: "invalid_json" }

    }

    return { ok: true, data: parsed as Record<string, unknown> }

  } catch {

    return { ok: false, status: 400, error: "Invalid JSON payload.", code: "invalid_json" }

  }

}

export async function POST(request: Request) {

  if (isRateLimited(getClientIp(request))) {

    return json(
      { error: "Too many attempts. Try again in a moment.", code: "rate_limited" },
      429,
      { "retry-after": String(Math.ceil(RATE_WINDOW_MS / 1000)) },
    )

  }

  const payload = await readPayload(request)

  if (!payload.ok) return json({ error: payload.error, code: payload.code }, payload.status)

  if (typeof payload.data.company === "string" && payload.data.company.trim() !== "") {

    return json({ ok: true }, 201)

  }

  const email = normalizeEmail(payload.data.email)

  if (!email) {

    return json({ error: "Please enter a valid email address.", code: "invalid_email" }, 400)

  }

  const source = normalizeSource(payload.data.source)

  try {

    const result = await addToWaitlist(email, source)

    if (result === "duplicate") {

      return json({ ok: false, already: true, error: "You're already on the waitlist.", code: "already_exists" }, 409)

    }

    return json({ ok: true }, 201)

  } catch (err) {

    console.error("[waitlist] failed to save email:", err)

    return json({ error: "Could not join the waitlist right now.", code: "server_error" }, 500)

  }
}