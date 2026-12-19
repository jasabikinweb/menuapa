"use client";

import React, { useState } from "react";
import AppShell from "./AppShell";
import { CatalogItemIcon, DishIllustration } from "./CatalogArtwork";
import RecipeGuideView from "./RecipeGuideView";
import { COMMON_INGREDIENTS, KITCHEN_TOOLS } from "@/lib/catalog";
import type { RecipeData, UserSession } from "@/types/menuapa";

type Mode = "choose" | "direct" | "inventory";
type InventoryStep = 1 | 2 | 3;

interface SelectedIngredient {
  key: string;
  name: string;
  quantity: string;
}

interface MenuSuggestion {
  title: string;
  reason: string;
  prepTime: number;
  imageKey: string;
}

const QUICK_DISH_IDEAS = [
  "Nasi Goreng Kampung",
  "Mie Kuah Spesial",
  "Ayam Kecap Praktis",
  "Telur Dadar Padang",
  "Soto Ayam Sederhana",
  "Es Teh Susu Gula Aren",
];

export default function MenuApaClient({ user }: { user: UserSession }) {
  const [mode, setMode] = useState<Mode>("choose");
  const [recipe, setRecipe] = useState<RecipeData | null>(null);

  // Direct mode state
  const [directDish, setDirectDish] = useState("");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Inventory mode state
  const [invStep, setInvStep] = useState<InventoryStep>(1);
  const [selectedTools, setSelectedTools] = useState<string[]>(["wajan", "kompor", "spatula"]);
  const [customTool, setCustomTool] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState<Record<string, SelectedIngredient>>({});
  const [customIngName, setCustomIngName] = useState("");
  const [customIngQty, setCustomIngQty] = useState("");
  const [inventoryDish, setInventoryDish] = useState("");
  const [suggestions, setSuggestions] = useState<MenuSuggestion[]>([]);
  const [suggesting, setSuggesting] = useState(false);

  function toggleTool(key: string) {
    setSelectedTools((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  function addCustomTool() {
    const trimmed = customTool.trim();
    if (!trimmed) return;
    if (!selectedTools.includes(trimmed)) {
      setSelectedTools((prev) => [...prev, trimmed]);
    }
    setCustomTool("");
  }

  function toggleIngredient(item: { key: string; name: string; defaultUnit?: string }) {
    setSelectedIngredients((prev) => {
      const copy = { ...prev };
      if (copy[item.key]) {
        delete copy[item.key];
      } else {
        copy[item.key] = {
          key: item.key,
          name: item.name,
          quantity: `1 ${item.defaultUnit || "secukupnya"}`,
        };
      }
      return copy;
    });
  }

  function updateIngredientQty(key: string, quantity: string) {
    setSelectedIngredients((prev) => {
      if (!prev[key]) return prev;
      return { ...prev, [key]: { ...prev[key], quantity } };
    });
  }

  function addCustomIngredient() {
    const name = customIngName.trim();
    if (!name) return;
    const key = `custom-${name.toLowerCase().replace(/\s+/g, "-")}`;
    setSelectedIngredients((prev) => ({
      ...prev,
      [key]: {
        key,
        name,
        quantity: customIngQty.trim() || "secukupnya",
      },
    }));
    setCustomIngName("");
    setCustomIngQty("");
  }

  async function handleGenerateDirect(dishNameOverride?: string) {
    const target = (dishNameOverride ?? directDish).trim();
    if (!target) {
      setError("Tuliskan nama masakan yang ingin Anda buat.");
      return;
    }
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          dishName: target,
          modeType: "direct",
        }),
      });
      const data = (await res.json()) as { recipe?: RecipeData; error?: string };
      if (!res.ok || !data.recipe) {
        throw new Error(data.error || "Gagal membuat panduan resep.");
      }
      setRecipe(data.recipe);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan saat menghubungi AI.");
    } finally {
      setGenerating(false);
    }
  }

  function resolveToolNames(): string[] {
    return selectedTools.map((k) => {
      const found = KITCHEN_TOOLS.find((t) => t.key === k);
      return found ? found.name : k;
    });
  }

  async function handleSuggestMenus() {
    setSuggesting(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "suggest",
          availableTools: resolveToolNames(),
          availableIngredients: Object.values(selectedIngredients).map((i) => ({
            name: i.name,
            quantity: i.quantity,
          })),
        }),
      });
      const data = (await res.json()) as { suggestions?: MenuSuggestion[]; error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Gagal meminta saran menu.");
      }
      setSuggestions(data.suggestions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal meminta saran menu.");
    } finally {
      setSuggesting(false);
    }
  }

  async function handleGenerateInventory(dishNameOverride?: string) {
    const target = (dishNameOverride ?? inventoryDish).trim();
    if (!target) {
      setError("Tuliskan mau masak apa atau pilih salah satu saran AI.");
      return;
    }
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          dishName: target,
          modeType: "inventory",
          availableTools: resolveToolNames(),
          availableIngredients: Object.values(selectedIngredients).map((i) => ({
            name: i.name,
            quantity: i.quantity,
          })),
        }),
      });
      const data = (await res.json()) as { recipe?: RecipeData; error?: string };
      if (!res.ok || !data.recipe) {
        throw new Error(data.error || "Gagal membuat panduan resep.");
      }
      setRecipe(data.recipe);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan saat menghubungi AI.");
    } finally {
      setGenerating(false);
    }
  }

  if (recipe) {
    return (
      <AppShell user={user}>
        <RecipeGuideView
          recipe={recipe}
          onBack={() => setRecipe(null)}
        />
      </AppShell>
    );
  }

  return (
    <AppShell user={user}>
      <div className="space-y-6 pb-12">
        {error && (
          <div className="px-4 py-3 rounded-2xl bg-red-500/15 text-red-700 dark:text-red-300 text-sm font-semibold flex items-center justify-between">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError(null)}
              className="text-xs underline ml-3 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Mode 0: Choose Path */}
        {mode === "choose" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Menu Apa Hari Ini?</h2>
              <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                Pilih cara mulai yang paling nyaman buat Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              {/* Path 1 */}
              <button
                type="button"
                onClick={() => {
                  setMode("direct");
                  setError(null);
                }}
                className="text-left rounded-[32px] p-6 sm:p-7 card-shadow transition-transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-4"
                style={{ backgroundColor: "var(--bg-card)" }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-3"
                      style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
                    >
                      Pilihan 1 • Cepat
                    </span>
                    <h3
                      className="text-xl sm:text-2xl font-extrabold leading-snug"
                      style={{ color: "var(--text-sidebar-active)" }}
                    >
                      Sampaikan Mau Masak Apa
                    </h3>
                    <p
                      className="text-xs sm:text-sm mt-2 opacity-85 leading-relaxed"
                      style={{ color: "var(--text-sidebar-active)" }}
                    >
                      Sudah tahu mau masak apa? Langsung ketik namanya (misal: Nasi Goreng), AI siapkan daftar bahan, takaran, alat berfoto, dan panduan sampai matang.
                    </p>
                  </div>
                  <DishIllustration imageKey="rice-dish" className="w-24 h-24 shrink-0" />
                </div>
                <div className="flex items-center justify-end">
                  <span
                    className="px-4 py-2 rounded-full text-xs font-extrabold"
                    style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
                  >
                    Pilih Jalur Ini →
                  </span>
                </div>
              </button>

              {/* Path 2 */}
              <button
                type="button"
                onClick={() => {
                  setMode("inventory");
                  setInvStep(1);
                  setError(null);
                }}
                className="text-left rounded-[32px] p-6 sm:p-7 card-shadow transition-transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-4 border"
                style={{
                  backgroundColor: "var(--bg-card-soft)",
                  borderColor: "var(--border-soft)",
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-3"
                      style={{ backgroundColor: "var(--bg-card)", color: "var(--text-sidebar-active)" }}
                    >
                      Pilihan 2 • Sesuai Isi Dapur
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                      Sesuaikan Alat & Bahan di Rumah
                    </h3>
                    <p className="text-xs sm:text-sm mt-2 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      Pilih alat dapur yang tersedia, centang bahan & jumlahnya di rumah, lalu tentukan mau masak apa (atau minta saran AI).
                    </p>
                  </div>
                  <DishIllustration imageKey="stir-fry" className="w-24 h-24 shrink-0" />
                </div>
                <div className="flex items-center justify-end">
                  <span
                    className="px-4 py-2 rounded-full text-xs font-extrabold"
                    style={{ backgroundColor: "var(--bg-card)", color: "var(--text-sidebar-active)" }}
                  >
                    Mulai Pilih Alat →
                  </span>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Mode 1: Direct Dish Input */}
        {mode === "direct" && (
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => setMode("choose")}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-full cursor-pointer"
              style={{ backgroundColor: "var(--bg-card-soft)" }}
            >
              ← Ganti Pilihan
            </button>

            <div
              className="rounded-[32px] p-6 sm:p-8 card-shadow space-y-5"
              style={{ backgroundColor: "var(--bg-card-soft)" }}
            >
              <div>
                <h2 className="text-2xl font-extrabold">Mau Masak Apa Hari Ini?</h2>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                  Tulis nama masakan yang Anda inginkan, nanti AI siapkan panduan visualnya.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleGenerateDirect();
                }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="text"
                  value={directDish}
                  onChange={(e) => setDirectDish(e.target.value)}
                  placeholder="Contoh: Nasi Goreng Kampung, Soto Ayam, Pisang Goreng..."
                  className="flex-1 px-5 py-3.5 rounded-full text-sm sm:text-base outline-none border"
                  style={{
                    backgroundColor: "var(--bg-main)",
                    borderColor: "var(--border-soft)",
                  }}
                />
                <button
                  type="submit"
                  disabled={generating}
                  className="px-7 py-3.5 rounded-full text-sm font-extrabold transition-transform active:scale-95 disabled:opacity-50 cursor-pointer shrink-0"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    color: "var(--text-sidebar-active)",
                  }}
                >
                  {generating ? "Meracik Resep..." : "Buat Panduan Masak"}
                </button>
              </form>

              <div>
                <p className="text-xs font-bold mb-2" style={{ color: "var(--text-muted)" }}>
                  Atau ketuk ide cepat:
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_DISH_IDEAS.map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      disabled={generating}
                      onClick={() => {
                        setDirectDish(idea);
                        handleGenerateDirect(idea);
                      }}
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold transition-transform hover:scale-105 cursor-pointer"
                      style={{ backgroundColor: "var(--bg-main)" }}
                    >
                      {idea}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mode 2: Inventory Wizard (Step 1 Tools -> Step 2 Ingredients -> Step 3 Dish) */}
        {mode === "inventory" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  if (invStep === 1) setMode("choose");
                  else setInvStep((s) => (s - 1) as InventoryStep);
                }}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-full cursor-pointer"
                style={{ backgroundColor: "var(--bg-card-soft)" }}
              >
                ← {invStep === 1 ? "Ganti Pilihan" : "Langkah Sebelumnya"}
              </button>

              {/* Step Indicator */}
              <div className="flex items-center gap-2 text-xs font-bold">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`px-3 py-1 rounded-full ${
                      invStep === step ? "shadow-sm" : "opacity-55"
                    }`}
                    style={{
                      backgroundColor:
                        invStep === step ? "var(--bg-card)" : "var(--bg-card-soft)",
                      color:
                        invStep === step ? "var(--text-sidebar-active)" : "var(--text-primary)",
                    }}
                  >
                    {step === 1 ? "1. Alat" : step === 2 ? "2. Bahan" : "3. Mau Masak Apa"}
                  </span>
                ))}
              </div>
            </div>

            {/* Step 1: Select Available Kitchen Tools */}
            {invStep === 1 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold">
                    Alat Masak Apa Saja yang Ada di Rumah?
                  </h2>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Ketuk gambar alat yang tersedia di dapur Anda ({selectedTools.length} dipilih).
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
                  {KITCHEN_TOOLS.map((tool) => {
                    const active = selectedTools.includes(tool.key);
                    return (
                      <button
                        key={tool.key}
                        type="button"
                        onClick={() => toggleTool(tool.key)}
                        className={`text-left p-2.5 sm:p-3 rounded-2xl border overflow-hidden transition-all flex items-center gap-2.5 sm:gap-3 cursor-pointer ${
                          active ? "ring-2 shadow-sm" : "opacity-80 hover:opacity-100"
                        }`}
                        style={{
                          backgroundColor: active ? "var(--bg-card-soft)" : "var(--bg-surface)",
                          borderColor: active ? "var(--accent)" : "var(--border-soft)",
                        }}
                      >
                        <CatalogItemIcon imageKey={tool.key} type="tool" className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] sm:text-sm font-bold leading-snug break-words">{tool.name}</p>
                          <p className="text-[10px] sm:text-[11px]" style={{ color: "var(--text-muted)" }}>
                            {active ? "Tersedia" : tool.category}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Add custom tool */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customTool}
                    onChange={(e) => setCustomTool(e.target.value)}
                    placeholder="Tambah alat lain (misal: Microwave, Panggangan)..."
                    className="flex-1 px-4 py-2.5 rounded-full text-sm outline-none border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-soft)",
                    }}
                  />
                  <button
                    type="button"
                    onClick={addCustomTool}
                    className="px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: "var(--bg-card-soft)" }}
                  >
                    + Tambah
                  </button>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setInvStep(2)}
                    className="px-6 py-3 rounded-full text-sm font-extrabold cursor-pointer transition-transform active:scale-95"
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-sidebar-active)",
                    }}
                  >
                    Lanjut Pilih Bahan ({selectedTools.length} alat) →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Select Available Ingredients & Quantities */}
            {invStep === 2 && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold">
                    Bahan Apa Saja & Berapa Banyak yang Ada?
                  </h2>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Ketuk bahan yang ada di rumah, lalu sesuaikan perkiraan jumlahnya.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {COMMON_INGREDIENTS.map((item) => {
                    const selected = selectedIngredients[item.key];
                    return (
                      <div
                        key={item.key}
                        className={`p-3 rounded-2xl border overflow-hidden transition-all ${
                          selected ? "ring-2 shadow-sm" : "opacity-85 hover:opacity-100"
                        }`}
                        style={{
                          backgroundColor: selected ? "var(--bg-card-soft)" : "var(--bg-surface)",
                          borderColor: selected ? "var(--accent)" : "var(--border-soft)",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => toggleIngredient(item)}
                          className="w-full text-left flex items-center gap-3 cursor-pointer"
                        >
                          <CatalogItemIcon
                            imageKey={item.key}
                            type="ingredient"
                            className="w-10 h-10 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs sm:text-sm font-bold leading-snug break-words">{item.name}</p>
                            <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                              {selected ? "Dipilih" : item.category}
                            </p>
                          </div>
                        </button>

                        {selected && (
                          <div className="mt-2.5 flex items-center gap-2">
                            <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                              Jumlah:
                            </span>
                            <input
                              type="text"
                              value={selected.quantity}
                              onChange={(e) => updateIngredientQty(item.key, e.target.value)}
                              className="flex-1 px-3 py-1 rounded-full text-xs font-bold outline-none border"
                              style={{
                                backgroundColor: "var(--bg-main)",
                                borderColor: "var(--border-soft)",
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Add custom ingredient */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  <input
                    type="text"
                    value={customIngName}
                    onChange={(e) => setCustomIngName(e.target.value)}
                    placeholder="Bahan lain (misal: Sosis, Kornet)"
                    className="sm:col-span-1 px-4 py-2.5 rounded-full text-sm outline-none border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-soft)",
                    }}
                  />
                  <input
                    type="text"
                    value={customIngQty}
                    onChange={(e) => setCustomIngQty(e.target.value)}
                    placeholder="Jumlah (misal: 3 buah)"
                    className="sm:col-span-1 px-4 py-2.5 rounded-full text-sm outline-none border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-soft)",
                    }}
                  />
                  <button
                    type="button"
                    onClick={addCustomIngredient}
                    className="px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: "var(--bg-card-soft)" }}
                  >
                    + Tambah Bahan Lain
                  </button>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (Object.keys(selectedIngredients).length === 0) {
                        setError("Pilih minimal 1 bahan yang ada di rumah.");
                        return;
                      }
                      setError(null);
                      setInvStep(3);
                    }}
                    className="px-6 py-3 rounded-full text-sm font-extrabold cursor-pointer transition-transform active:scale-95"
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-sidebar-active)",
                    }}
                  >
                    Lanjut Tanya Mau Masak Apa ({Object.keys(selectedIngredients).length} bahan) →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Ask What to Cook + Optional AI Suggestions */}
            {invStep === 3 && (
              <div
                className="rounded-[32px] p-6 sm:p-8 card-shadow space-y-5"
                style={{ backgroundColor: "var(--bg-card-soft)" }}
              >
                <div>
                  <h2 className="text-2xl font-extrabold">
                    Dengan Alat & Bahan Tadi, Mau Masak Apa?
                  </h2>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Alat dipilih: {resolveToolNames().join(", ")} • Bahan:{" "}
                    {Object.values(selectedIngredients)
                      .map((i) => `${i.name} (${i.quantity})`)
                      .join(", ")}
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleGenerateInventory();
                  }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="text"
                    value={inventoryDish}
                    onChange={(e) => setInventoryDish(e.target.value)}
                    placeholder="Contoh: Nasi Goreng, Telur Dadar, Tumis Sayur..."
                    className="flex-1 px-5 py-3.5 rounded-full text-sm sm:text-base outline-none border"
                    style={{
                      backgroundColor: "var(--bg-main)",
                      borderColor: "var(--border-soft)",
                    }}
                  />
                  <button
                    type="submit"
                    disabled={generating}
                    className="px-7 py-3.5 rounded-full text-sm font-extrabold transition-transform active:scale-95 disabled:opacity-50 cursor-pointer shrink-0"
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-sidebar-active)",
                    }}
                  >
                    {generating ? "Meracik Resep..." : "Buatkan Panduannya"}
                  </button>
                </form>

                {/* AI Menu Suggestions */}
                <div className="pt-2 border-t" style={{ borderColor: "var(--border-soft)" }}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <p className="text-xs font-bold" style={{ color: "var(--text-muted)" }}>
                      Bingung mau masak apa dari bahan tadi?
                    </p>
                    <button
                      type="button"
                      disabled={suggesting}
                      onClick={handleSuggestMenus}
                      className="px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-transform active:scale-95"
                      style={{ backgroundColor: "var(--bg-main)" }}
                    >
                      {suggesting ? "AI Sedang Berpikir..." : "Minta 3 Saran Menu dari AI"}
                    </button>
                  </div>

                  {suggestions.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {suggestions.map((sug) => (
                        <button
                          key={sug.title}
                          type="button"
                          disabled={generating}
                          onClick={() => {
                            setInventoryDish(sug.title);
                            handleGenerateInventory(sug.title);
                          }}
                          className="text-left p-4 rounded-2xl border transition-transform hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-2"
                          style={{
                            backgroundColor: "var(--bg-main)",
                            borderColor: "var(--border-soft)",
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <DishIllustration imageKey={sug.imageKey} className="w-12 h-12 shrink-0" />
                            <div>
                              <h4 className="text-sm font-extrabold">{sug.title}</h4>
                              <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                                ~{sug.prepTime} menit
                              </p>
                            </div>
                          </div>
                          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                            {sug.reason}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
