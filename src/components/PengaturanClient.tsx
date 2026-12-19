"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "./AppShell";
import type { UserSession } from "@/types/menuapa";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PengaturanClient({
  user,
  driveConfigured,
}: {
  user: UserSession;
  driveConfigured: boolean;
}) {
  const router = useRouter();
  const [theme, setTheme] = useState<"light" | "dark">(user.theme);
  const [avatarFileId, setAvatarFileId] = useState<string | null>(user.avatarFileId);
  const [uploading, setUploading] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleThemeChange(nextTheme: "light" | "dark") {
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("menuapa_theme", nextTheme);
    } catch {
      // ignore
    }
    const res = await fetch("/api/user/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ theme: nextTheme }),
    });
    if (res.ok) {
      setToast({
        type: "success",
        text: `Tema ${nextTheme === "dark" ? "Gelap" : "Terang"} diterapkan.`,
      });
      router.refresh();
    }
  }

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setToast(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/user/avatar", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { avatarFileId?: string; error?: string };
      if (!res.ok || !data.avatarFileId) {
        throw new Error(data.error || "Gagal mengunggah foto ke Google Drive.");
      }
      setAvatarFileId(data.avatarFileId);
      setToast({
        type: "success",
        text: "Foto profil berhasil disimpan ke Google Drive!",
      });
      router.refresh();
    } catch (err) {
      setToast({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal mengunggah foto.",
      });
    } finally {
      setUploading(false);
    }
  }

  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSavingPassword(true);
    setToast(null);
    try {
      const res = await fetch("/api/user/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengubah password.");
      }
      setCurrentPassword("");
      setNewPassword("");
      setToast({ type: "success", text: "Password berhasil diperbarui." });
    } catch (err) {
      setToast({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal mengubah password.",
      });
    } finally {
      setSavingPassword(false);
    }
  }

  async function handleInstallPwa() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const avatarSrc = avatarFileId ? `/api/drive/${avatarFileId}` : "/logo.jpeg";

  return (
    <AppShell user={{ ...user, theme, avatarFileId }}>
      <div className="space-y-6 pb-12 max-w-3xl">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Pengaturan</h2>
          <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Atur profil (Google Drive), tema terang/gelap, keamanan akun, dan instalasi PWA.
          </p>
        </div>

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
              className="text-xs underline ml-3 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Profile & Google Drive Avatar */}
        <section
          className="rounded-3xl p-5 sm:p-6 border space-y-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-soft)",
          }}
        >
          <h3 className="text-lg font-extrabold">Profil & Penyimpanan Google Drive</h3>
          <div className="flex flex-wrap items-center gap-4">
            <img
              src={avatarSrc}
              alt={user.username}
              className="w-20 h-20 rounded-full object-cover border-2 bg-white shadow-sm"
              style={{ borderColor: "var(--bg-card)" }}
            />
            <div className="space-y-2">
              <p className="text-base font-extrabold">@{user.username}</p>
              <label
                className="inline-block px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-sidebar-active)",
                }}
              >
                {uploading ? "Mengunggah ke Drive..." : "Ganti Foto Profil (Google Drive)"}
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploading}
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
              {!driveConfigured && (
                <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                  Catatan: Variabel Google Drive belum diisi di server; isi{" "}
                  <code>GOOGLE_DRIVE_CLIENT_EMAIL</code>, <code>GOOGLE_DRIVE_PRIVATE_KEY</code>,
                  dan <code>GOOGLE_DRIVE_FOLDER_ID</code> di Vercel untuk mengaktifkan upload foto.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Theme Switcher */}
        <section
          className="rounded-3xl p-5 sm:p-6 border space-y-3"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-soft)",
          }}
        >
          <h3 className="text-lg font-extrabold">Tampilan Tema</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleThemeChange("light")}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                theme === "light" ? "ring-2 shadow-sm" : "opacity-75"
              }`}
              style={{
                backgroundColor: "#ffffff",
                color: "#14213d",
                borderColor: theme === "light" ? "#14213d" : "rgba(0,0,0,0.1)",
              }}
            >
              <p className="text-sm font-extrabold">Mode Terang</p>
              <p className="text-xs opacity-75 mt-0.5">Putih bersih & hijau pastel</p>
            </button>

            <button
              type="button"
              onClick={() => handleThemeChange("dark")}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                theme === "dark" ? "ring-2 shadow-sm" : "opacity-75"
              }`}
              style={{
                backgroundColor: "#0f1714",
                color: "#f1f5f2",
                borderColor: theme === "dark" ? "#a3d45e" : "rgba(255,255,255,0.12)",
              }}
            >
              <p className="text-sm font-extrabold">Mode Gelap</p>
              <p className="text-xs opacity-75 mt-0.5">Slate gelap adem di mata</p>
            </button>
          </div>
        </section>

        {/* PWA Install Card */}
        <section
          className="rounded-3xl p-5 sm:p-6 border flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            backgroundColor: "var(--bg-card-soft)",
            borderColor: "var(--border-soft)",
          }}
        >
          <div className="flex items-center gap-4">
            <img
              src="/logo.jpeg"
              alt="Logo MenuApa"
              className="w-14 h-14 rounded-2xl object-contain bg-white shadow-sm"
            />
            <div>
              <h3 className="text-base font-extrabold">Install MenuApa di HP / Chrome (PWA)</h3>
              <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                Ikon aplikasi otomatis menggunakan logo resmi MenuApa.
              </p>
            </div>
          </div>

          {installPrompt ? (
            <button
              type="button"
              onClick={handleInstallPwa}
              className="px-5 py-2.5 rounded-full text-xs font-extrabold shrink-0 cursor-pointer"
              style={{
                backgroundColor: "var(--bg-card)",
                color: "var(--text-sidebar-active)",
              }}
            >
              Install Sekarang
            </button>
          ) : (
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ backgroundColor: "var(--bg-main)" }}>
              Buka menu Chrome (⋮) → Install App
            </span>
          )}
        </section>

        {/* Change Password */}
        <section
          className="rounded-3xl p-5 sm:p-6 border space-y-4"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-soft)",
          }}
        >
          <h3 className="text-lg font-extrabold">Ganti Password</h3>
          <form onSubmit={handlePasswordSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Password lama"
                className="px-4 py-2.5 rounded-2xl text-sm outline-none border"
                style={{
                  backgroundColor: "var(--bg-main)",
                  borderColor: "var(--border-soft)",
                }}
              />
              <input
                type="password"
                required
                minLength={5}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Password baru (min. 5 karakter)"
                className="px-4 py-2.5 rounded-2xl text-sm outline-none border"
                style={{
                  backgroundColor: "var(--bg-main)",
                  borderColor: "var(--border-soft)",
                }}
              />
            </div>
            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                disabled={savingPassword}
                className="px-5 py-2.5 rounded-full text-xs font-extrabold cursor-pointer disabled:opacity-50"
                style={{
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-sidebar-active)",
                }}
              >
                {savingPassword ? "Menyimpan..." : "Simpan Password Baru"}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="px-5 py-2.5 rounded-full text-xs font-extrabold text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
              >
                Keluar Akun
              </button>
            </div>
          </form>
        </section>
      </div>
    </AppShell>
  );
}
