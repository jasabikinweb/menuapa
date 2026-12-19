import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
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

    // Return generated recipe without saving to DB yet;
    // it will only be persisted if the user clicks "Selesai Masak & Simpan ke Riwayat".
    return NextResponse.json({ recipe });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memproses resep AI.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
