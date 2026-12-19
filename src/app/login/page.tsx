"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Terjadi kesalahan.");
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memproses permintaan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "var(--bg-surface)" }}
    >
      <div
        className="w-full max-w-md rounded-[32px] p-6 sm:p-8 card-shadow border"
        style={{
          backgroundColor: "var(--bg-main)",
          borderColor: "var(--border-soft)",
        }}
      >
        {/* Logo */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-md border bg-white mb-3" style={{ borderColor: "var(--border-soft)" }}>
            <img
              src="/logo.jpeg"
              alt="Logo MenuApa"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">MenuApa</h1>
          <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
            Ide Masak Setiap Hari — Sesuai Bahan & Alat di Rumah
          </p>
        </div>

        {/* Mode Switcher */}
        <div
          className="grid grid-cols-2 p-1 rounded-full mb-5"
          style={{ backgroundColor: "var(--bg-card-soft)" }}
        >
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
              mode === "login" ? "shadow-sm" : "opacity-70"
            }`}
            style={{
              backgroundColor: mode === "login" ? "var(--bg-main)" : "transparent",
            }}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
              mode === "register" ? "shadow-sm" : "opacity-70"
            }`}
            style={{
              backgroundColor: mode === "register" ? "var(--bg-main)" : "transparent",
            }}
          >
            Daftar Baru
          </button>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-2xl bg-red-500/15 text-red-700 dark:text-red-300 text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold mb-1.5">Username</label>
            <input
              type="text"
              required
              minLength={3}
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="contoh: budi_dapur"
              className="w-full px-4 py-3 rounded-2xl text-sm outline-none border transition-all focus:ring-2"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-soft)",
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-1.5">Password</label>
            <input
              type="password"
              required
              minLength={5}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 5 karakter"
              className="w-full px-4 py-3 rounded-2xl text-sm outline-none border transition-all focus:ring-2"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-soft)",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full text-sm font-extrabold transition-transform active:scale-98 disabled:opacity-50 cursor-pointer"
            style={{
              backgroundColor: "var(--bg-card)",
              color: "var(--text-sidebar-active)",
            }}
          >
            {loading
              ? "Memproses..."
              : mode === "login"
              ? "Masuk ke Dapur"
              : "Daftar & Mulai Masak"}
          </button>
        </form>
      </div>
    </div>
  );
}
