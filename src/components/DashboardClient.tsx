"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppShell from "./AppShell";
import { DishIllustration } from "./CatalogArtwork";
import RecipeGuideView from "./RecipeGuideView";
import type { RecipeData, UserSession } from "@/types/menuapa";

const CATEGORIES = ["Semua", "Makan Berat", "Cemilan", "Minuman"] as const;

export default function DashboardClient({
  user,
  initialRecipes,
  stats,
}: {
  user: UserSession;
  initialRecipes: RecipeData[];
  stats: { totalCooked: number; totalRecipes: number; cookedThisWeek: number };
}) {
  const [recipes, setRecipes] = useState<RecipeData[]>(initialRecipes);
  const [recipeTotal, setRecipeTotal] = useState<number>(stats.totalRecipes);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("Semua");
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeData | null>(null);

  async function handleDeleteRecipe(recipeId: number) {
    setRecipes((prev) => prev.filter((r) => r.id !== recipeId));
    setRecipeTotal((t) => Math.max(0, t - 1));
    if (selectedRecipe?.id === recipeId) {
      setSelectedRecipe(null);
    }
    await fetch(`/api/recipes/${recipeId}`, { method: "DELETE" }).catch(() => {});
  }

  async function fetchFiltered(nextSearch: string, nextCategory: string) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (nextSearch.trim()) params.set("q", nextSearch.trim());
      if (nextCategory !== "Semua") params.set("category", nextCategory);
      const res = await fetch(`/api/recipes?${params.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as { items: RecipeData[] };
        setRecipes(data.items || []);
      }
    } finally {
      setLoading(false);
    }
  }

  const featured = recipes[0] || null;
  const popularList = recipes.slice(1);

  return (
    <AppShell
      user={user}
      searchValue={search}
      onSearchChange={(val) => {
        setSearch(val);
        if (val === "") fetchFiltered("", category);
      }}
      onSearchSubmit={() => fetchFiltered(search, category)}
    >
      {selectedRecipe ? (
        <RecipeGuideView
          recipe={selectedRecipe}
          onBack={() => setSelectedRecipe(null)}
          onDelete={selectedRecipe.id ? () => handleDeleteRecipe(selectedRecipe.id!) : undefined}
        />
      ) : (
        <div className="space-y-7 pb-10">
          {/* 3-Column Compact Metric Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            <div
              className="rounded-2xl p-3.5 sm:p-4 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-soft)",
              }}
            >
              <p className="text-[11px] sm:text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                Total Dimasak
              </p>
              <p className="text-xl sm:text-2xl font-extrabold mt-0.5">{stats.totalCooked}</p>
            </div>
            <div
              className="rounded-2xl p-3.5 sm:p-4 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-soft)",
              }}
            >
              <p className="text-[11px] sm:text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                Resep Tersimpan
              </p>
              <p className="text-xl sm:text-2xl font-extrabold mt-0.5">{recipeTotal}</p>
            </div>
            <div
              className="rounded-2xl p-3.5 sm:p-4 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-soft)",
              }}
            >
              <p className="text-[11px] sm:text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                Minggu Ini
              </p>
              <p className="text-xl sm:text-2xl font-extrabold mt-0.5">
                {stats.cookedThisWeek}
              </p>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    fetchFiltered(search, cat);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
                    active ? "shadow-sm" : "opacity-75 hover:opacity-100"
                  }`}
                  style={{
                    backgroundColor: active ? "var(--bg-card)" : "var(--bg-card-soft)",
                    color: active ? "var(--text-sidebar-active)" : "var(--text-primary)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Featured Hero Card (Matching Reference Design with Overhanging Dish Illustration) */}
          {featured ? (
            <div className="pt-10">
              <div
                onClick={() => setSelectedRecipe(featured)}
                className="relative rounded-[32px] p-6 sm:p-7 card-shadow cursor-pointer transition-transform hover:-translate-y-0.5 max-w-md"
                style={{ backgroundColor: "var(--bg-card)" }}
              >
                <div className="-mt-16 mb-3 flex justify-center">
                  <DishIllustration
                    imageKey={featured.imageKey}
                    className="w-36 h-36 drop-shadow-md"
                  />
                </div>

                <h2
                  className="text-2xl font-extrabold tracking-tight"
                  style={{ color: "var(--text-sidebar-active)" }}
                >
                  {featured.title}
                </h2>
                <p
                  className="text-xs sm:text-sm mt-1.5 leading-relaxed opacity-85"
                  style={{ color: "var(--text-sidebar-active)" }}
                >
                  {featured.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span
                    className="text-base font-extrabold"
                    style={{ color: "var(--text-sidebar-active)" }}
                  >
                    {featured.prepTime} menit • {featured.servings} porsi
                  </span>
                  <div className="flex items-center gap-2">
                    {featured.id && (
                      <button
                        type="button"
                        title="Hapus resep dari Dashboard"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteRecipe(featured.id!);
                        }}
                        className="px-3 py-1.5 rounded-full text-xs font-bold bg-red-500/15 text-red-700 dark:text-red-300 hover:bg-red-500/25 cursor-pointer"
                      >
                        Hapus
                      </button>
                    )}
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-xl"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.45)",
                        color: "var(--text-sidebar-active)",
                      }}
                    >
                      +
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              className="rounded-[32px] p-7 card-shadow flex flex-col sm:flex-row items-center justify-between gap-5"
              style={{ backgroundColor: "var(--bg-card)" }}
            >
              <div className="flex items-center gap-4">
                <DishIllustration imageKey="rice-dish" className="w-24 h-24 shrink-0" />
                <div>
                  <h2
                    className="text-xl sm:text-2xl font-extrabold"
                    style={{ color: "var(--text-sidebar-active)" }}
                  >
                    Mau masak apa hari ini?
                  </h2>
                  <p
                    className="text-sm mt-1 opacity-85"
                    style={{ color: "var(--text-sidebar-active)" }}
                  >
                    Tanya AI MenuApa atau pilih alat & bahan yang ada di dapur Anda sekarang.
                  </p>
                </div>
              </div>
              <Link
                href="/menu-apa"
                className="px-6 py-3 rounded-full text-sm font-extrabold shrink-0 shadow-sm transition-transform hover:scale-105"
                style={{
                  backgroundColor: "var(--bg-main)",
                  color: "var(--text-primary)",
                }}
              >
                Buka Menu Apa?
              </Link>
            </div>
          )}

          {/* Popular / Recent Recipes List (Reference Style Horizontal Cards) */}
          {popularList.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold">Resep Terbaru Anda</h3>
                <Link
                  href="/menu-apa"
                  className="text-xs font-bold underline"
                  style={{ color: "var(--text-muted)" }}
                >
                  + Buat Resep Baru
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 sm:pl-6">
                {popularList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedRecipe(item)}
                    className="relative text-left rounded-[28px] p-4 pl-20 sm:pl-24 transition-transform hover:-translate-y-0.5 cursor-pointer"
                    style={{ backgroundColor: "var(--bg-card-soft)" }}
                  >
                    <div className="absolute -left-5 top-1/2 -translate-y-1/2">
                      <DishIllustration
                        imageKey={item.imageKey}
                        className="w-24 h-24 drop-shadow-sm"
                      />
                    </div>
                    <h4 className="text-lg font-extrabold leading-tight">{item.title}</h4>
                    <p
                      className="text-xs mt-1 line-clamp-2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.description}
                    </p>
                    <p className="text-sm font-extrabold mt-2.5">
                      {item.prepTime} menit • {item.category}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {loading && (
            <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
              Memuat resep...
            </p>
          )}
        </div>
      )}
    </AppShell>
  );
}
