import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, getSql } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  const { id } = await context.params;
  const recipeId = Number(id);
  if (!recipeId || Number.isNaN(recipeId)) {
    return NextResponse.json({ error: "ID resep tidak valid." }, { status: 400 });
  }

  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT id, code, title, description, category, modetype, servings, preptime,
           toolsjson, ingredientsjson, stepsjson, imagekey, createdat
    FROM recipes
    WHERE id = ${recipeId} AND userid = ${user.id}
    LIMIT 1
  `;

  if (rows.length === 0) {
    return NextResponse.json({ error: "Resep tidak ditemukan." }, { status: 404 });
  }

  const row = rows[0];
  return NextResponse.json({
    recipe: {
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
    },
  });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Belum login." }, { status: 401 });
  }

  const { id } = await context.params;
  const recipeId = Number(id);
  if (!recipeId || Number.isNaN(recipeId)) {
    return NextResponse.json({ error: "ID resep tidak valid." }, { status: 400 });
  }

  await ensureSchema();
  const sql = getSql();
  const deleted = await sql`
    DELETE FROM recipes
    WHERE id = ${recipeId} AND userid = ${user.id}
    RETURNING id
  `;

  if (deleted.length === 0) {
    return NextResponse.json({ error: "Resep tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, id: recipeId });
}
