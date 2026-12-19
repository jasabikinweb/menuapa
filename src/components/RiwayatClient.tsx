"use client";

import React, { useState } from "react";
import Link from "next/link";
import AppShell from "./AppShell";
import { DishIllustration } from "./CatalogArtwork";
import RecipeGuideView from "./RecipeGuideView";
import type { HistoryItem, UserSession } from "@/types/menuapa";

function formatDateIndo(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function RiwayatClient({
  user,
  initialItems,
  initialTotal,
  initialQuery = "",
}: {
  user: UserSession;
  initialItems: HistoryItem[];
  initialTotal: number;
  initialQuery?: string;
}) {
  const [items, setItems] = useState<HistoryItem[]>(initialItems);
  const [total, setTotal] = useState(initialTotal);
  const [search, setSearch] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<HistoryItem | null>(null);

  async function loadHistory(nextQuery: string, nextOffset = 0, append = false) {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        q: nextQuery.trim(),
        limit: "10",
        offset: String(nextOffset),
      });
      const res = await fetch(`/api/history?${params.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as { items: HistoryItem[]; total: number };
        setItems((prev) => (append ? [...prev, ...data.items] : data.items));
        setTotal(data.total);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell
      user={user}
      searchValue={search}
      onSearchChange={(val) => {
        setSearch(val);
        if (val === "") loadHistory("", 0, false);
      }}
      onSearchSubmit={() => loadHistory(search, 0, false)}
    >
      {selectedHistory ? (
        <RecipeGuideView
          recipe={selectedHistory.recipe}
          initialServings={selectedHistory.servingsUsed}
          onBack={() => setSelectedHistory(null)}
          onSavedToHistory={() => loadHistory(search, 0, false)}
        />
      ) : (
        <div className="space-y-6 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Riwayat Masakan</h2>
              <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
                Urutan terbaru paling atas — ketuk masakan untuk dilakukan ulang.
              </p>
            </div>
            <Link
              href="/menu-apa"
              className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold"
              style={{
                backgroundColor: "var(--bg-card)",
                color: "var(--text-sidebar-active)",
              }}
            >
              + Masak Menu Baru
            </Link>
          </div>

          {items.length === 0 ? (
            <div
              className="rounded-[28px] p-8 text-center border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-soft)",
              }}
            >
              <DishIllustration imageKey="soup-bowl" className="w-24 h-24 mx-auto mb-3" />
              <p className="text-base font-bold">Belum ada riwayat masakan</p>
              <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                Setelah selesai memasak lewat Menu Apa?, riwayat Anda akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4 sm:pl-6">
              {items.map((item) => (
                <button
                  key={item.historyId}
                  type="button"
                  onClick={() => setSelectedHistory(item)}
                  className="relative text-left rounded-[28px] p-4 pl-20 sm:pl-24 transition-transform hover:-translate-y-0.5 cursor-pointer card-shadow"
                  style={{ backgroundColor: "var(--bg-card-soft)" }}
                >
                  <div className="absolute -left-5 top-1/2 -translate-y-1/2">
                    <DishIllustration
                      imageKey={item.recipe.imageKey}
                      className="w-24 h-24 drop-shadow-sm"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono opacity-65">{item.historyCode}</span>
                    <span
                      className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: "var(--bg-main)" }}
                    >
                      Masak Ulang →
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold mt-1 leading-tight">
                    {item.recipe.title}
                  </h3>
                  <p className="text-xs mt-1 line-clamp-1" style={{ color: "var(--text-muted)" }}>
                    {item.servingsUsed} porsi • {item.recipe.category}
                  </p>
                  <p className="text-xs font-semibold mt-2" style={{ color: "var(--text-muted)" }}>
                    Dimasak pada {formatDateIndo(item.cookedAt)}
                  </p>
                </button>
              ))}
            </div>
          )}

          {items.length < total && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                disabled={loading}
                onClick={() => loadHistory(search, items.length, true)}
                className="px-6 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
                style={{ backgroundColor: "var(--bg-card-soft)" }}
              >
                {loading ? "Memuat..." : "Muat Riwayat Lebih Lama"}
              </button>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
