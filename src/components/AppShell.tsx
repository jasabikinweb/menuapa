"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { UserSession } from "@/types/menuapa";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/menu-apa", label: "Menu Apa?" },
  { href: "/riwayat", label: "Riwayat" },
  { href: "/pengaturan", label: "Pengaturan" },
];

export default function AppShell({
  user,
  searchValue = "",
  onSearchChange,
  onSearchSubmit,
  children,
}: {
  user: UserSession;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  onSearchSubmit?: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(user.theme);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [localSearch, setLocalSearch] = useState(searchValue);

  useEffect(() => {
    setTheme(user.theme);
    document.documentElement.setAttribute("data-theme", user.theme);
    try {
      localStorage.setItem("menuapa_theme", user.theme);
    } catch {
      // ignore storage errors
    }
  }, [user.theme]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("menuapa_theme", nextTheme);
    } catch {
      // ignore
    }
    await fetch("/api/user/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ theme: nextTheme }),
    }).catch(() => {});
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  async function handleInstallPwa() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
    setDrawerOpen(false);
  }

  const avatarSrc = user.avatarFileId ? `/api/drive/${user.avatarFileId}` : "/logo.jpeg";

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "var(--bg-main)" }}>
      {/* Reference-style Fixed Vertical Left Sidebar */}
      <aside
        className="fixed left-0 top-0 bottom-0 z-30 w-16 sm:w-20 flex flex-col items-center justify-between py-5 select-none transition-colors"
        style={{ backgroundColor: "var(--bg-sidebar)" }}
      >
        {/* Top Circular Avatar */}
        <Link
          href="/pengaturan"
          title={`Profil ${user.username}`}
          className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white/80 shadow-md transition-transform hover:scale-105"
        >
          <img
            src={avatarSrc}
            alt={user.username}
            className="w-full h-full object-cover bg-white"
          />
        </Link>

        {/* Vertical Rotated Navigation Tabs with Bulge & Dot Indicator */}
        <nav className="flex-1 flex flex-col items-center justify-center gap-6 w-full py-4">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className="relative w-full flex items-center justify-center py-2 group"
              >
                <span
                  className={`vertical-tab-text text-xs sm:text-sm tracking-wide transition-all ${
                    active ? "font-extrabold" : "font-medium opacity-80 group-hover:opacity-100"
                  }`}
                  style={{
                    color: active ? "var(--text-sidebar-active)" : "var(--text-sidebar)",
                  }}
                >
                  {item.label}
                </span>

                {/* Signature Semicircular Bulge + Dark Dot on Active Tab */}
                {active && (
                  <span
                    className="absolute -right-3 w-6 h-10 rounded-r-full flex items-center justify-center pointer-events-none"
                    style={{ backgroundColor: "var(--bg-sidebar)" }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: "var(--text-sidebar-active)" }}
                    />
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Floating Overflow Button (⋮) */}
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-label="Menu Lainnya"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
          style={{ backgroundColor: "var(--bg-main)", color: "var(--text-primary)" }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>
      </aside>

      {/* Overflow Quick Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px]"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="fixed left-20 sm:left-24 bottom-5 w-64 rounded-3xl p-4 card-shadow border"
            style={{
              backgroundColor: "var(--bg-main)",
              borderColor: "var(--border-soft)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 pb-3 mb-3 border-b" style={{ borderColor: "var(--border-soft)" }}>
              <img
                src="/logo.jpeg"
                alt="MenuApa"
                className="w-9 h-9 rounded-xl object-cover bg-white"
              />
              <div>
                <p className="text-sm font-bold">MenuApa</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  @{user.username}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 text-sm">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center justify-between px-3 py-2.5 rounded-2xl transition-colors hover:opacity-90 cursor-pointer"
                style={{ backgroundColor: "var(--bg-card-soft)" }}
              >
                <span className="font-semibold">
                  {theme === "light" ? "Mode Gelap" : "Mode Terang"}
                </span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {theme === "light" ? (
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  ) : (
                    <>
                      <circle cx="12" cy="12" r="5" />
                      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                    </>
                  )}
                </svg>
              </button>

              {installPrompt && (
                <button
                  type="button"
                  onClick={handleInstallPwa}
                  className="flex items-center justify-between px-3 py-2.5 rounded-2xl font-semibold transition-colors cursor-pointer"
                  style={{ backgroundColor: "var(--bg-card)", color: "var(--text-sidebar-active)" }}
                >
                  <span>Install Aplikasi (PWA)</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                  </svg>
                </button>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center justify-between px-3 py-2.5 rounded-2xl font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              >
                <span>Keluar Akun</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 ml-16 sm:ml-20 min-w-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
          {/* Reference Top Greeting + Pill Search Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Hai {user.username},
              </h1>
              <p className="text-xs sm:text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
                MenuApa — Ide Masak Setiap Hari
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (onSearchSubmit) {
                  onSearchSubmit();
                } else {
                  router.push(`/riwayat?q=${encodeURIComponent(localSearch)}`);
                }
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full w-full sm:w-64 transition-all focus-within:ring-2"
              style={{ backgroundColor: "var(--bg-card-soft)" }}
            >
              <input
                type="text"
                value={onSearchChange ? searchValue : localSearch}
                onChange={(e) => {
                  if (onSearchChange) onSearchChange(e.target.value);
                  else setLocalSearch(e.target.value);
                }}
                placeholder="cari resep / riwayat..."
                className="bg-transparent outline-none text-sm w-full placeholder:opacity-70"
                style={{ color: "var(--text-primary)" }}
              />
              <button type="submit" aria-label="Cari" className="opacity-70 hover:opacity-100 cursor-pointer">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
            </form>
          </header>

          {children}
        </div>
      </main>
    </div>
  );
}
