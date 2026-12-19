import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ensureSchema, generateSequentialCode, getSql } from "@/lib/db";
import { generateRecipeWithAI, suggestMenusFromInventory } from "@/lib/gemini";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan login terlebih dahulu." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      action?: "generate" | "suggest";
      dishName?: string;
      modeType?: "direct" | "inventory";
      availableTools?: string[];
      availableIngredients?: Array<{ name: string; quantity: string }>;
    };

    if (body.action === "suggest") {
      const suggestions = await suggestMenusFromInventory({
        tools: body.availableTools || [],
        ingredients: body.availableIngredients || [],
      });
      return NextResponse.json({ suggestions });
    }

    const dishName = (body.dishName || "").trim();
    if (!dishName) {
      return NextResponse.json(
        { error: "Tuliskan nama masakan yang ingin dibuat terlebih dahulu." },
        { status: 400 }
      );
    }

    const modeType = body.modeType === "inventory" ? "inventory" : "direct";
    const recipe = await generateRecipeWithAI({
      dishName,
      modeType,
      availableTools: body.availableTools,
      availableIngredients: body.availableIngredients,
    });

    await ensureSchema();
    const sql = getSql();
    const code = await generateSequentialCode("recipes", "RCP");

    const inserted = await sql`
      INSERT INTO recipes (
        code, userid, title, description, category, modetype,
        servings, preptime, toolsjson, ingredientsjson, stepsjson, imagekey
      )
      VALUES (
        ${code},
        ${user.id},
        ${recipe.title},
        ${recipe.description},
        ${recipe.category},
        ${recipe.modeType},
        ${recipe.servings},
        ${recipe.prepTime},
        ${JSON.stringify(recipe.tools)}::jsonb,
        ${JSON.stringify(recipe.ingredients)}::jsonb,
        ${JSON.stringify(recipe.steps)}::jsonb,
        ${recipe.imageKey}
      )
      RETURNING id, code, createdat
    `;

    return NextResponse.json({
      recipe: {
        ...recipe,
        id: Number(inserted[0].id),
        code: String(inserted[0].code),
        createdAt: String(inserted[0].createdat),
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memproses resep AI.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
