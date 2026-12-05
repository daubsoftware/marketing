import postgres, { type Sql } from "postgres"

const globalForDb = globalThis as typeof globalThis & {
  __daubsMarketingSql?: Sql
}

export function getDb(): Sql {

  if (globalForDb.__daubsMarketingSql) return globalForDb.__daubsMarketingSql

  const url = process.env.DATABASE_URL?.trim()

  if (!url) throw new Error("DATABASE_URL is not set")

  const client = postgres(url, {
    max: 3,
    idle_timeout: 20,
    connect_timeout: 10,
    prepare: false,
  })

  globalForDb.__daubsMarketingSql = client
  return client

}

export async function closeDb(): Promise<void> {

  const client = globalForDb.__daubsMarketingSql

  if (!client) return

  globalForDb.__daubsMarketingSql = undefined
  await client.end()

}