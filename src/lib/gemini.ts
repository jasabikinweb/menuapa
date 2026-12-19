import type { RecipeData } from "@/types/menuapa";
import { COMMON_INGREDIENTS, DISH_ILLUSTRATION_KEYS, KITCHEN_TOOLS } from "./catalog";

function getGeminiApiKey(): string {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("GEMINI_API_KEY belum diatur di environment variable.");
  }
  return key;
}

const TOOL_KEYS = KITCHEN_TOOLS.map((t) => t.key).join(", ");
const INGREDIENT_KEYS = COMMON_INGREDIENTS.map((i) => i.key).join(", ");
const DISH_KEYS = DISH_ILLUSTRATION_KEYS.join(", ");

async function callGeminiJson<T>(prompt: string): Promise<T> {
  const apiKey = getGeminiApiKey();
  const primaryModel = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const candidateModels = Array.from(
    new Set([
      primaryModel,
      "gemini-2.5-flash-lite",
      "gemini-2.5-flash",
      "gemini-2.0-flash",
    ])
  );

  let lastStatus = 500;
  let lastErrorText = "";

  for (const model of candidateModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.5,
          responseMimeType: "application/json",
        },
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error("AI tidak mengembalikan respons resep. Silakan coba lagi.");
      }

      try {
        return JSON.parse(rawText) as T;
      } catch {
        const cleaned = rawText.replace(/```json|```/g, "").trim();
        return JSON.parse(cleaned) as T;
      }
    }

    lastStatus = res.status;
    lastErrorText = await res.text();
    // Retry with fallback model if temporary overload (503), rate limit (429), or model unavailable (404)
    if (res.status === 503 || res.status === 429 || res.status === 404) {
      continue;
    }
    break;
  }

  if (lastStatus === 503 || lastStatus === 429) {
    throw new Error(
      "Server AI sedang sangat ramai saat ini. Silakan ketuk ulang tombolnya dalam beberapa detik."
    );
  }
  throw new Error(`Layanan AI belum merespons (${lastStatus}). ${lastErrorText}`);
}

export async function generateRecipeWithAI(params: {
  dishName: string;
  modeType: "direct" | "inventory";
  availableTools?: string[];
  availableIngredients?: Array<{ name: string; quantity: string }>;
}): Promise<RecipeData> {
  const { dishName, modeType, availableTools, availableIngredients } = params;

  const inventoryContext =
    modeType === "inventory"
      ? `
KONTEKS DAPUR PENGGUNA:
- Alat yang tersedia di rumah: ${availableTools?.join(", ") || "alat dapur standar"}
- Bahan yang tersedia di rumah: ${
          availableIngredients?.map((i) => `${i.name} (${i.quantity})`).join(", ") ||
          "bahan standar"
        }
WAJIB menyesuaikan teknik memasak dengan alat yang tersedia tersebut (jika tidak ada kompor/wajan tapi ada rice cooker, jelaskan cara masak pakai alat yang ada). Jika ada bumbu dasar wajib yang belum disebut pengguna (misal garam/minyak), beri catatan singkat "(jika ada / opsional)".`
      : "";

  const prompt = `Kamu adalah Koki Asisten MenuApa yang ramah, praktis, dan jelas untuk pemula di Indonesia.
Buatkan panduan resep lengkap untuk masakan: "${dishName}".
${inventoryContext}

Kembalikan HANYA JSON valid dengan struktur persis berikut:
{
  "title": "Nama masakan yang menggugah selera",
  "description": "Ringkasan 1 kalimat singkat bahan utama dan cita rasa",
  "category": "Makan Berat" | "Cemilan" | "Minuman",
  "servings": 2,
  "prepTime": 20,
  "imageKey": "pilih satu dari: ${DISH_KEYS}",
  "tools": [
    {
      "name": "Nama alat",
      "imageKey": "pilih paling cocok dari: ${TOOL_KEYS}",
      "note": "Keterangan singkat fungsi (opsional)"
    }
  ],
  "ingredients": [
    {
      "name": "Nama bahan",
      "amount": 2,
      "unit": "butir / sdm / gram / siung / piring",
      "imageKey": "pilih paling cocok dari: ${INGREDIENT_KEYS}",
      "note": "Catatan singkat misal 'cincang halus' (opsional)"
    }
  ],
  "steps": [
    {
      "stepNumber": 1,
      "title": "Judul langkah singkat (3-5 kata)",
      "instruction": "Instruksi jelas langkah demi langkah yang mudah diikuti pemula sampai masakan jadi.",
      "durationSeconds": 180,
      "tip": "Tips anti-gagal singkat (opsional)"
    }
  ]
}

Aturan penting:
1. "amount" wajib berupa angka murni (contoh: 2, 0.5, 100) agar bisa dikali otomatis saat porsi diubah.
2. Untuk langkah yang butuh waktu tunggu/tumis/rebus, isi "durationSeconds" dalam detik (contoh: 180 untuk 3 menit); jika tidak butuh timer, isi 0.
3. Buat 4 sampai 7 langkah yang runtut dari persiapan hingga penyajian matang.`;

  const result = await callGeminiJson<Omit<RecipeData, "modeType">>(prompt);

  return {
    title: result.title || dishName,
    description: result.description || "Resep praktis buatan AI MenuApa.",
    category:
      result.category === "Cemilan" || result.category === "Minuman"
        ? result.category
        : "Makan Berat",
    modeType,
    servings: Number(result.servings) > 0 ? Number(result.servings) : 2,
    prepTime: Number(result.prepTime) > 0 ? Number(result.prepTime) : 15,
    imageKey: DISH_ILLUSTRATION_KEYS.includes(result.imageKey as never)
      ? result.imageKey
      : "rice-dish",
    tools: Array.isArray(result.tools) ? result.tools : [],
    ingredients: Array.isArray(result.ingredients)
      ? result.ingredients.map((ing) => ({
          name: ing.name,
          amount: Number(ing.amount) || 1,
          unit: ing.unit || "secukupnya",
          imageKey: ing.imageKey || "garam-gula",
          note: ing.note,
        }))
      : [],
    steps: Array.isArray(result.steps)
      ? result.steps.map((st, idx) => ({
          stepNumber: st.stepNumber || idx + 1,
          title: st.title || `Langkah ${idx + 1}`,
          instruction: st.instruction,
          durationSeconds: Number(st.durationSeconds) > 0 ? Number(st.durationSeconds) : undefined,
          tip: st.tip,
        }))
      : [],
  };
}

export async function suggestMenusFromInventory(params: {
  tools: string[];
  ingredients: Array<{ name: string; quantity: string }>;
}): Promise<Array<{ title: string; reason: string; prepTime: number; imageKey: string }>> {
  const prompt = `Kamu adalah Koki Asisten MenuApa.
Berdasarkan alat dapur: ${params.tools.join(", ") || "alat standar"}
dan bahan di rumah: ${params.ingredients.map((i) => `${i.name} (${i.quantity})`).join(", ")}.

Sarankan 3 ide masakan Indonesia yang PALING MASUK AKAL dan enak dibuat sekarang juga.
Kembalikan JSON array persis:
[
  {
    "title": "Nama Masakan",
    "reason": "Alasan singkat cocok dengan bahan & alat",
    "prepTime": 15,
    "imageKey": "pilih dari: ${DISH_KEYS}"
  }
]`;

  const suggestions = await callGeminiJson<
    Array<{ title: string; reason: string; prepTime: number; imageKey: string }>
  >(prompt);
  return Array.isArray(suggestions) ? suggestions.slice(0, 3) : [];
}
