import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, getSql } from "@/lib/db";
import RiwayatClient from "@/components/RiwayatClient";
import type { HistoryItem } from "@/types/menuapa";

export const dynamic = "force-dynamic";

export default async function RiwayatPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const sp = await searchParams;
  const q = (sp.q || "").trim();
  const pattern = `%${q}%`;

  await ensureSchema();
  const sql = getSql();

  const [rows, countRows] = await Promise.all([
    sql`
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
      ORDER BY h.cookedat DESC
      LIMIT 10 OFFSET 0
    `,
    sql`
      SELECT COUNT(*)::int AS total
      FROM history h
      JOIN recipes r ON r.id = h.recipeid
      WHERE h.userid = ${user.id}
        AND (${q === ""} OR r.title ILIKE ${pattern} OR r.description ILIKE ${pattern})
    `,
  ]);

  const initialItems: HistoryItem[] = rows.map((row) => ({
    historyId: Number(row.historyid),
    historyCode: String(row.historycode),
    servingsUsed: Number(row.servingsused),
    cookedAt: String(row.cookedat),
    recipe: {
      id: Number(row.recipeid),
      code: String(row.recipecode),
      title: String(row.title),
      description: String(row.description || ""),
      category: (row.category as HistoryItem["recipe"]["category"]) || "Makan Berat",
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

  return (
    <RiwayatClient
      user={user}
      initialItems={initialItems}
      initialTotal={Number(countRows[0]?.total ?? 0)}
      initialQuery={q}
    />
  );
}
