import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, generateSequentialCode, getSql } from "@/lib/db";
import type { HistoryItem } from "@/types/menuapa";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();
  const category = (searchParams.get("category") || "").trim();
  const limit = Math.min(Math.max(Number(searchParams.get("limit") || 10), 1), 50);
  const offset = Math.max(Number(searchParams.get("offset") || 0), 0);

  await ensureSchema();
  const sql = getSql();
  const pattern = `%${q}%`;

  const rows = await sql`
    SELECT
      h.id AS historyid,
      h.code AS historycode,
      h.servingsused,
      h.cookedat,
      r.id AS recipeid,
      r.code AS recipecode,
      r.title,
      r.description,
      r.category,
      r.modetype,
      r.servings,
      r.preptime,
      r.toolsjson,
      r.ingredientsjson,
      r.stepsjson,
      r.imagekey,
      r.createdat
    FROM history h
    JOIN recipes r ON r.id = h.recipeid
    WHERE h.userid = ${user.id}
      AND (${q === ""} OR r.title ILIKE ${pattern} OR r.description ILIKE ${pattern})
      AND (${category === "" || category === "Semua"} OR r.category = ${category})
    ORDER BY h.cookedat DESC
    LIMIT ${limit} OFFSET ${offset}
  `;

  const countRows = await sql`
    SELECT COUNT(*)::int AS total
    FROM history h
    JOIN recipes r ON r.id = h.recipeid
    WHERE h.userid = ${user.id}
      AND (${q === ""} OR r.title ILIKE ${pattern} OR r.description ILIKE ${pattern})
      AND (${category === "" || category === "Semua"} OR r.category = ${category})
  `;

  const items: HistoryItem[] = rows.map((row) => ({
    historyId: Number(row.historyid),
    historyCode: String(row.historycode),
    servingsUsed: Number(row.servingsused),
    cookedAt: String(row.cookedat),
    recipe: {
      id: Number(row.recipeid),
      code: String(row.recipecode),
      title: String(row.title),
      description: String(row.description || ""),
      category: row.category as "Makan Berat" | "Cemilan" | "Minuman",
      modeType: row.modetype === "inventory" ? "inventory" : "direct",
      servings: Number(row.servings),
      prepTime: Number(row.preptime),
      imageKey: String(row.imagekey || "rice-dish"),
      tools: Array.isArray(row.toolsjson) ? row.toolsjson : [],
      ingredients: Array.isArray(row.ingredientsjson) ? row.ingredientsjson : [],
      steps: Array.isArray(row.stepsjson) ? row.stepsjson : [],
      createdAt: String(row.createdat),
    },
  }));

  return NextResponse.json({
    items,
    total: Number(countRows[0]?.total ?? 0),
    limit,
    offset,
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { recipeId?: number; servingsUsed?: number };
    const recipeId = Number(body.recipeId);
    const servingsUsed = Math.max(Number(body.servingsUsed || 2), 1);

    if (!recipeId || Number.isNaN(recipeId)) {
      return NextResponse.json({ error: "ID resep tidak valid." }, { status: 400 });
    }

    await ensureSchema();
    const sql = getSql();
    const code = await generateSequentialCode("history", "HIS");

    const inserted = await sql`
      INSERT INTO history (code, userid, recipeid, servingsused)
      VALUES (${code}, ${user.id}, ${recipeId}, ${servingsUsed})
      RETURNING id, code, cookedat
    `;

    return NextResponse.json({
      historyId: Number(inserted[0].id),
      historyCode: String(inserted[0].code),
      cookedAt: String(inserted[0].cookedat),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menyimpan riwayat masak.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
