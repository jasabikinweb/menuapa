import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, getSql } from "@/lib/db";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();
  const category = (searchParams.get("category") || "").trim();
  const limit = Math.min(Math.max(Number(searchParams.get("limit") || 12), 1), 50);
  const offset = Math.max(Number(searchParams.get("offset") || 0), 0);

  await ensureSchema();
  const sql = getSql();
  const pattern = `%${q}%`;

  const rows = await sql`
    SELECT id, code, title, description, category, modetype, servings, preptime,
           toolsjson, ingredientsjson, stepsjson, imagekey, createdat
    FROM recipes
    WHERE userid = ${user.id}
      AND (${q === ""} OR title ILIKE ${pattern} OR description ILIKE ${pattern})
      AND (${category === "" || category === "Semua"} OR category = ${category})
    ORDER BY createdat DESC
    LIMIT ${limit} OFFSET ${offset}
  `;

  return NextResponse.json({
    items: rows.map((row) => ({
      id: Number(row.id),
      code: String(row.code),
      title: String(row.title),
      description: String(row.description || ""),
      category: row.category,
      modeType: row.modetype,
      servings: Number(row.servings),
      prepTime: Number(row.preptime),
      imageKey: String(row.imagekey || "rice-dish"),
      tools: Array.isArray(row.toolsjson) ? row.toolsjson : [],
      ingredients: Array.isArray(row.ingredientsjson) ? row.ingredientsjson : [],
      steps: Array.isArray(row.stepsjson) ? row.stepsjson : [],
      createdAt: String(row.createdat),
    })),
  });
}
