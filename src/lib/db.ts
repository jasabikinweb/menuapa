import { neon } from "@neondatabase/serverless";

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL belum diatur di environment variable.");
  }
  return url;
}

export function getSql() {
  return neon(getDatabaseUrl());
}

let schemaReadyPromise: Promise<void> | null = null;

/**
 * Safe idempotent schema migration for Neon PostgreSQL.
 * Creates tables only if they do not exist; never drops or truncates existing data.
 */
export async function ensureSchema(): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          username VARCHAR(50) UNIQUE NOT NULL,
          passwordhash TEXT NOT NULL,
          avatarfileid TEXT,
          theme VARCHAR(10) DEFAULT 'light',
          createdat TIMESTAMP DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS recipes (
          id SERIAL PRIMARY KEY,
          code VARCHAR(30) UNIQUE NOT NULL,
          userid INTEGER REFERENCES users(id) ON DELETE CASCADE,
          title VARCHAR(150) NOT NULL,
          description TEXT DEFAULT '',
          category VARCHAR(50) NOT NULL DEFAULT 'Makan Berat',
          modetype VARCHAR(20) NOT NULL DEFAULT 'direct',
          servings INTEGER DEFAULT 2,
          preptime INTEGER DEFAULT 15,
          toolsjson JSONB NOT NULL,
          ingredientsjson JSONB NOT NULL,
          stepsjson JSONB NOT NULL,
          imagekey VARCHAR(100) DEFAULT 'rice-dish',
          createdat TIMESTAMP DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS history (
          id SERIAL PRIMARY KEY,
          code VARCHAR(30) UNIQUE NOT NULL,
          userid INTEGER REFERENCES users(id) ON DELETE CASCADE,
          recipeid INTEGER REFERENCES recipes(id) ON DELETE CASCADE,
          servingsused INTEGER DEFAULT 2,
          cookedat TIMESTAMP DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}

/**
 * Generates sequential unique code PREFIX-YYYYMM-XXX using MAX + 1 in the current month.
 */
export async function generateSequentialCode(
  table: "recipes" | "history",
  prefix: "RCP" | "HIS"
): Promise<string> {
  const sql = getSql();
  const now = new Date();
  const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const likePattern = `${prefix}-${ym}-%`;

  const rows =
    table === "recipes"
      ? await sql`SELECT code FROM recipes WHERE code LIKE ${likePattern} ORDER BY code DESC LIMIT 1`
      : await sql`SELECT code FROM history WHERE code LIKE ${likePattern} ORDER BY code DESC LIMIT 1`;

  let nextNum = 1;
  if (rows.length > 0 && typeof rows[0].code === "string") {
    const parts = rows[0].code.split("-");
    const lastNum = parseInt(parts[2] ?? "0", 10);
    if (!Number.isNaN(lastNum)) {
      nextNum = lastNum + 1;
    }
  }
  return `${prefix}-${ym}-${String(nextNum).padStart(3, "0")}`;
}
