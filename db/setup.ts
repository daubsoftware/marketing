import { readFileSync } from "node:fs"
import { closeDb, getDb } from "../lib/db"

const schemaSql = readFileSync(new URL("./schema.sql", import.meta.url), "utf8")
const sql = getDb()

try {

  await sql.unsafe(schemaSql)
  console.log("Waitlist schema applied.")

} finally {

  await closeDb()

}
