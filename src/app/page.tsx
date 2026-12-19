import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, getSql } from "@/lib/db";
import DashboardClient from "@/components/DashboardClient";
import type { RecipeData } from "@/types/menuapa";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  await ensureSchema();
  const sql = getSql();

  const [recipeRows, cookedCountRow, recipeCountRow, weekCountRow] = await Promise.all([
    sql`
      SELECT id, code, title, description, category, modetype, servings, preptime,
             toolsjson, ingredientsjson, stepsjson, imagekey, createdat
      FROM recipes
      WHERE userid = ${user.id}
      ORDER BY createdat DESC
      LIMIT 10
    `,
    sql`SELECT COUNT(*)::int AS total FROM history WHERE userid = ${user.id}`,
    sql`SELECT COUNT(*)::int AS total FROM recipes WHERE userid = ${user.id}`,
    sql`SELECT COUNT(*)::int AS total FROM history WHERE userid = ${user.id} AND cookedat >= NOW() - INTERVAL '7 days'`,
  ]);

  const initialRecipes: RecipeData[] = recipeRows.map((row) => ({
    id: Number(row.id),
    code: String(row.code),
    title: String(row.title),
    description: String(row.description || ""),
    category: (row.category as RecipeData["category"]) || "Makan Berat",
    modeType: row.modetype === "inventory" ? "inventory" : "direct",
    servings: Number(row.servings),
    prepTime: Number(row.preptime),
    imageKey: String(row.imagekey || "rice-dish"),
    tools: Array.isArray(row.toolsjson) ? row.toolsjson : [],
    ingredients: Array.isArray(row.ingredientsjson) ? row.ingredientsjson : [],
    steps: Array.isArray(row.stepsjson) ? row.stepsjson : [],
    createdAt: String(row.createdat),
  }));

  return (
    <DashboardClient
      user={user}
      initialRecipes={initialRecipes}
      stats={{
        totalCooked: Number(cookedCountRow[0]?.total ?? 0),
        totalRecipes: Number(recipeCountRow[0]?.total ?? 0),
        cookedThisWeek: Number(weekCountRow[0]?.total ?? 0),
      }}
    />
  );
}
