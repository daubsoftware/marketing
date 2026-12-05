import type { Sql } from "postgres"
import { getDb } from "@/lib/db"

const LOCAL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/
const DOMAIN_LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/
const SOURCE_RE = /^[a-z0-9_-]{1,32}$/

let schemaReady: Promise<void> | null = null

export function normalizeEmail(raw: unknown): string | null {

  if (typeof raw !== "string" || /[\r\n]/.test(raw)) return null

  const email = raw.trim().toLowerCase()

  if (email.length < 3 || email.length > 254 || /\s/.test(email)) return null

  const at = email.indexOf("@")

  if (at <= 0 || at !== email.lastIndexOf("@")) return null

  const local = email.slice(0, at)
  const domain = email.slice(at + 1)

  if (local.length > 64 || local.startsWith(".") || local.endsWith(".") || local.includes("..")) return null

  if (!LOCAL_RE.test(local)) return null

  if (domain.length < 3 || domain.length > 253) return null

  const labels = domain.split(".")

  if (labels.length < 2) return null

  for (const label of labels) {

    if (!DOMAIN_LABEL_RE.test(label)) return null

  }

  const tld = labels[labels.length - 1]

  if (tld.length < 2 || /^\d+$/.test(tld)) return null

  return email

}

export function normalizeSource(raw: unknown): string {

  if (typeof raw !== "string") return "unknown"

  const source = raw.trim().toLowerCase()

  return SOURCE_RE.test(source) ? source : "unknown"

}

export async function ensureWaitlistTable(sql: Sql = getDb()): Promise<void> {

  if (!schemaReady) {

    schemaReady = (async () => {

      await sql`
        CREATE TABLE IF NOT EXISTS waitlist (
          id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
          email text NOT NULL,
          source text NOT NULL DEFAULT 'unknown',
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `
      await sql`
        CREATE UNIQUE INDEX IF NOT EXISTS waitlist_email_lower_uidx
          ON waitlist (lower(email))
      `

    })().catch((err) => {

      schemaReady = null
      throw err

    })

  }

  return schemaReady

}

function isUndefinedTableError(err: unknown): boolean {

  return typeof err === "object" && err !== null && "code" in err && (err as { code?: unknown }).code === "42P01"

}

export async function addToWaitlist(email: string, source: string): Promise<"created" | "duplicate"> {

  const sql = getDb()

  const insert = () => sql<{ id: string }[]>`
    INSERT INTO waitlist (email, source)
    VALUES (${email}, ${source})
    ON CONFLICT ((lower(email))) DO NOTHING
    RETURNING id
  `

  let rows: { id: string }[]

  try {

    rows = await insert()

  } catch (err) {

    if (!isUndefinedTableError(err)) throw err

    await ensureWaitlistTable(sql)

    rows = await insert()

  }

  return rows.length > 0 ? "created" : "duplicate"

}