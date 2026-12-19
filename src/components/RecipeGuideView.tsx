"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { RecipeData } from "@/types/menuapa";
import { CatalogItemIcon, DishIllustration } from "./CatalogArtwork";

function formatAmount(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  if (Number.isInteger(rounded)) return String(rounded);
  return rounded.toFixed(1).replace(/\.0$/, "");
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function RecipeGuideView({
  recipe,
  initialServings,
  onBack,
  onDelete,
  onSavedToHistory,
}: {
  recipe: RecipeData;
  initialServings?: number;
  onBack?: () => void;
  onDelete?: () => void;
  onSavedToHistory?: () => void;
}) {
  const router = useRouter();
  const baseServings = recipe.servings > 0 ? recipe.servings : 2;
  const [servings, setServings] = useState<number>(initialServings || baseServings);
  const [checkedTools, setCheckedTools] = useState<Record<number, boolean>>({});
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Built-in Cooking Timer state
  const currentStep = recipe.steps[activeStepIdx];
  const stepDuration = currentStep?.durationSeconds || 0;
  const [remainingSec, setRemainingSec] = useState<number>(stepDuration);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [saving, setSaving] = useState(false);
  const [savedRecipeId, setSavedRecipeId] = useState<number | undefined>(recipe.id);
  const [completedHistoryCode, setCompletedHistoryCode] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    setTimerRunning(false);
    setRemainingSec(currentStep?.durationSeconds || 0);
  }, [activeStepIdx, currentStep?.durationSeconds]);

  useEffect(() => {
    if (!timerRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          try {
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            osc.type = "sine";
            osc.frequency.setValueAtTime(880, ctx.currentTime);
            osc.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
          } catch {
            // AudioContext optional
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning]);

  const scaleFactor = servings / baseServings;
  const progressPct =
    recipe.steps.length > 0 ? Math.round(((activeStepIdx + 1) / recipe.steps.length) * 100) : 100;

  async function handleFinishCooking() {
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipeId: savedRecipeId,
          recipe: savedRecipeId ? undefined : recipe,
          servingsUsed: servings,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        historyCode?: string;
        recipeId?: number;
      };
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan ke riwayat.");
      }
      if (data.recipeId) {
        setSavedRecipeId(data.recipeId);
      }
      setCompletedHistoryCode(data.historyCode || "OK");
      onSavedToHistory?.();
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err) {
      setToast({
        type: "error",
        text: err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan.",
      });
    } finally {
      setSaving(false);
    }
  }

  if (completedHistoryCode) {
    return (
      <div className="py-6 pb-12">
        <div
          className="rounded-[32px] p-7 sm:p-10 card-shadow text-center max-w-lg mx-auto space-y-5"
          style={{ backgroundColor: "var(--bg-card)" }}
        >
          <div className="flex justify-center">
            <DishIllustration imageKey={recipe.imageKey} className="w-32 h-32 drop-shadow-md" />
          </div>

          <div>
            <span
              className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold mb-2"
              style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
            >
              Selesai Masak • {completedHistoryCode}
            </span>
            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-tight"
              style={{ color: "var(--text-sidebar-active)" }}
            >
              {recipe.title} Siap Disajikan!
            </h2>
            <p
              className="text-sm mt-2 opacity-90"
              style={{ color: "var(--text-sidebar-active)" }}
            >
              Masakan Anda sudah tersimpan ke Riwayat ({servings} porsi) dan siap dimasak ulang kapan saja.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.push("/riwayat")}
              className="w-full sm:w-auto px-6 py-3 rounded-full text-sm font-extrabold shadow-sm transition-transform active:scale-95 cursor-pointer"
              style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
            >
              Lihat Riwayat Masakan
            </button>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="w-full sm:w-auto px-6 py-3 rounded-full text-sm font-bold transition-transform active:scale-95 cursor-pointer"
              style={{
                backgroundColor: "rgba(255,255,255,0.45)",
                color: "var(--text-sidebar-active)",
              }}
            >
              Kembali ke Dashboard
            </button>
          </div>

          <button
            type="button"
            onClick={() => setCompletedHistoryCode(null)}
            className="text-xs font-semibold underline opacity-80 hover:opacity-100 cursor-pointer"
            style={{ color: "var(--text-sidebar-active)" }}
          >
            Lihat Lagi Panduan Masak
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {toast && (
        <div
          className={`px-4 py-3 rounded-2xl text-sm font-semibold flex items-center justify-between ${
            toast.type === "success"
              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
              : "bg-red-500/15 text-red-700 dark:text-red-300"
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-3 text-xs underline cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Top Action Row (Back / Cancel + Optional Delete) */}
      {(onBack || onDelete) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-full transition-all hover:opacity-85 cursor-pointer"
              style={{ backgroundColor: "var(--bg-card-soft)" }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              {savedRecipeId ? "Kembali" : "Batalkan & Kembali"}
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="text-xs font-bold px-3.5 py-2 rounded-full bg-red-500/15 text-red-700 dark:text-red-300 hover:bg-red-500/25 cursor-pointer"
            >
              Hapus Resep
            </button>
          )}
        </div>
      )}

      {/* Hero Dish Card */}
      <div
        className="relative mt-8 rounded-[28px] p-5 sm:p-7 card-shadow flex flex-col sm:flex-row items-center gap-5"
        style={{ backgroundColor: "var(--bg-card)" }}
      >
        <div className="-mt-14 sm:-mt-4 sm:-ml-10 shrink-0">
          <DishIllustration imageKey={recipe.imageKey} className="w-32 h-32 sm:w-36 sm:h-36 drop-shadow-md" />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
            >
              {recipe.category}
            </span>
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{ backgroundColor: "rgba(255,255,255,0.45)", color: "var(--text-sidebar-active)" }}
            >
              ~{recipe.prepTime} menit
            </span>
            {recipe.code && (
              <span className="text-xs font-mono opacity-70">{recipe.code}</span>
            )}
          </div>

          <h2
            className="text-2xl sm:text-3xl font-extrabold tracking-tight"
            style={{ color: "var(--text-sidebar-active)" }}
          >
            {recipe.title}
          </h2>
          <p className="text-sm mt-1.5 opacity-90" style={{ color: "var(--text-sidebar-active)" }}>
            {recipe.description}
          </p>
        </div>

        {/* Dynamic Portion Adjuster */}
        <div
          className="rounded-2xl px-4 py-3 flex items-center gap-3 shrink-0"
          style={{ backgroundColor: "var(--bg-main)" }}
        >
          <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
            Porsi
          </span>
          <button
            type="button"
            onClick={() => setServings((s) => Math.max(1, s - 1))}
            className="w-7 h-7 rounded-full font-bold flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            style={{ backgroundColor: "var(--bg-card-soft)" }}
          >
            -
          </button>
          <span className="text-base font-extrabold w-6 text-center">{servings}</span>
          <button
            type="button"
            onClick={() => setServings((s) => Math.min(20, s + 1))}
            className="w-7 h-7 rounded-full font-bold flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
            style={{ backgroundColor: "var(--bg-card-soft)" }}
          >
            +
          </button>
        </div>
      </div>

      {/* Section 1: Tools Checklist */}
      <section>
        <h3 className="text-lg font-extrabold mb-3">1. Alat yang Disiapkan</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {recipe.tools.map((tool, idx) => {
            const checked = !!checkedTools[idx];
            return (
              <button
                key={`${tool.name}-${idx}`}
                type="button"
                onClick={() => setCheckedTools((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                className={`text-left p-2.5 sm:p-3 rounded-2xl border overflow-hidden transition-all flex items-center gap-2.5 sm:gap-3 cursor-pointer ${
                  checked ? "opacity-60 scale-[0.98]" : "hover:-translate-y-0.5"
                }`}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: checked ? "var(--accent)" : "var(--border-soft)",
                }}
              >
                <CatalogItemIcon imageKey={tool.imageKey} type="tool" className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className={`text-[11px] sm:text-sm font-bold leading-snug break-words ${checked ? "line-through" : ""}`}>
                    {tool.name}
                  </p>
                  {tool.note && (
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                      {tool.note}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Ingredients Checklist with Auto-Scaled Quantities */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-extrabold">2. Bahan & Takaran ({servings} porsi)</h3>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            Ketuk untuk centang
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {recipe.ingredients.map((ing, idx) => {
            const checked = !!checkedIngredients[idx];
            const scaledAmount = formatAmount(ing.amount * scaleFactor);
            return (
              <button
                key={`${ing.name}-${idx}`}
                type="button"
                onClick={() =>
                  setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }))
                }
                className={`text-left p-3.5 rounded-2xl border overflow-hidden transition-all flex items-center gap-3 cursor-pointer ${
                  checked ? "opacity-60 scale-[0.98]" : "hover:-translate-y-0.5"
                }`}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: checked ? "var(--accent)" : "var(--border-soft)",
                }}
              >
                <CatalogItemIcon
                  imageKey={ing.imageKey}
                  type="ingredient"
                  className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className={`text-xs sm:text-sm font-bold break-words ${checked ? "line-through" : ""}`}>
                    {ing.name}
                  </p>
                  <p className="text-xs font-extrabold mt-0.5" style={{ color: "var(--accent-orange)" }}>
                    {scaledAmount} {ing.unit}
                  </p>
                  {ing.note && (
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                      {ing.note}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Interactive Step-by-Step Guide + Built-In Timer */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-extrabold">3. Panduan Masak Langkah demi Langkah</h3>
          <span className="text-xs font-bold" style={{ color: "var(--text-muted)" }}>
            Langkah {activeStepIdx + 1} / {recipe.steps.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 rounded-full overflow-hidden mb-4" style={{ backgroundColor: "var(--bg-card-soft)" }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%`, backgroundColor: "var(--accent)" }}
          />
        </div>

        {/* Step Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-3">
          {recipe.steps.map((st, idx) => (
            <button
              key={st.stepNumber}
              type="button"
              onClick={() => setActiveStepIdx(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
                idx === activeStepIdx ? "scale-105 shadow-sm" : "opacity-65 hover:opacity-100"
              }`}
              style={{
                backgroundColor:
                  idx === activeStepIdx ? "var(--accent)" : "var(--bg-card-soft)",
                color: idx === activeStepIdx ? "var(--bg-main)" : "var(--text-primary)",
              }}
            >
              Langkah {idx + 1}
            </button>
          ))}
        </div>

        {/* Active Step Card */}
        {currentStep && (
          <div
            className="rounded-3xl p-5 sm:p-7 border card-shadow space-y-4"
            style={{
              backgroundColor: "var(--bg-card-soft)",
              borderColor: "var(--border-soft)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-extrabold mb-2"
                  style={{ backgroundColor: "var(--bg-card)", color: "var(--text-sidebar-active)" }}
                >
                  Tahap {activeStepIdx + 1}
                </span>
                <h4 className="text-xl font-extrabold">{currentStep.title}</h4>
              </div>
            </div>

            <p className="text-base leading-relaxed">{currentStep.instruction}</p>

            {currentStep.tip && (
              <div
                className="rounded-2xl p-3.5 text-sm border"
                style={{
                  backgroundColor: "var(--bg-main)",
                  borderColor: "var(--border-soft)",
                }}
              >
                <span className="font-bold">Tips Anti-Gagal: </span>
                <span style={{ color: "var(--text-muted)" }}>{currentStep.tip}</span>
              </div>
            )}

            {/* Built-in Timer Widget if step has duration */}
            {stepDuration > 0 && (
              <div
                className="rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border"
                style={{
                  backgroundColor: "var(--bg-main)",
                  borderColor: "var(--border-soft)",
                }}
              >
                <div>
                  <p className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                    Timer Langkah Ini
                  </p>
                  <p className="text-2xl font-extrabold font-mono tracking-wider">
                    {formatTimer(remainingSec)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="px-4 py-2 rounded-full text-xs font-bold transition-transform active:scale-95 cursor-pointer"
                    style={{
                      backgroundColor: "var(--bg-card)",
                      color: "var(--text-sidebar-active)",
                    }}
                  >
                    {timerRunning ? "Jeda" : remainingSec === 0 ? "Selesai!" : "Mulai Timer"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setRemainingSec(stepDuration);
                    }}
                    className="px-3.5 py-2 rounded-full text-xs font-semibold cursor-pointer"
                    style={{ backgroundColor: "var(--bg-card-soft)" }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={activeStepIdx === 0}
                onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                className="px-5 py-2.5 rounded-full text-sm font-bold disabled:opacity-40 transition-all cursor-pointer"
                style={{ backgroundColor: "var(--bg-main)" }}
              >
                Sebelumnya
              </button>

              {activeStepIdx < recipe.steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIdx((i) => Math.min(recipe.steps.length - 1, i + 1))
                  }
                  className="px-6 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95 cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--bg-main)",
                  }}
                >
                  Lanjut Langkah Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleFinishCooking}
                  className="px-6 py-2.5 rounded-full text-sm font-bold transition-transform active:scale-95 disabled:opacity-50 cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--bg-main)",
                  }}
                >
                  {saving ? "Menyimpan..." : "Selesai Masak & Simpan ke Riwayat"}
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
