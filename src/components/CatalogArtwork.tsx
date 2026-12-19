"use client";

import React from "react";

export function DishIllustration({
  imageKey,
  className = "w-28 h-28",
}: {
  imageKey: string;
  className?: string;
}) {
  switch (imageKey) {
    case "noodle-soup":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="42" ry="10" fill="rgba(20,33,61,0.12)" />
          <path d="M16 58C16 82 35 96 60 96C85 96 104 82 104 58H16Z" fill="#1E293B" />
          <ellipse cx="60" cy="58" rx="44" ry="14" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
          <path d="M30 58C38 50 52 64 62 56C72 48 84 62 92 55" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M28 63C40 55 54 68 65 60C76 52 86 64 94 59" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="44" cy="54" r="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="44" cy="54" r="5" fill="#F59E0B" />
          <ellipse cx="76" cy="54" rx="13" ry="8" fill="#D97706" />
          <circle cx="62" cy="46" r="5" fill="#EF4444" />
          <ellipse cx="76" cy="45" rx="7" ry="4" fill="#4ADE80" transform="rotate(-18 76 45)" />
          <line x1="78" y1="22" x2="54" y2="44" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="26" x2="62" y2="46" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "grilled-skewer":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="42" ry="10" fill="rgba(20,33,61,0.12)" />
          <ellipse cx="60" cy="70" rx="44" ry="22" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <ellipse cx="60" cy="68" rx="38" ry="17" fill="#4ADE80" />
          <line x1="20" y1="54" x2="94" y2="74" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="68" x2="96" y2="84" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <rect x="44" y="54" width="12" height="9" rx="3" fill="#B45309" transform="rotate(14 44 54)" />
          <rect x="59" y="58" width="12" height="9" rx="3" fill="#92400E" transform="rotate(14 59 58)" />
          <rect x="74" y="62" width="12" height="9" rx="3" fill="#B45309" transform="rotate(14 74 62)" />
          <rect x="46" y="68" width="12" height="9" rx="3" fill="#92400E" transform="rotate(12 46 68)" />
          <rect x="61" y="71" width="12" height="9" rx="3" fill="#B45309" transform="rotate(12 61 71)" />
          <circle cx="78" cy="48" r="11" fill="#451A03" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="52" cy="44" r="7" fill="#E2E8F0" />
          <circle cx="62" cy="43" r="7" fill="#F1F5F9" />
        </svg>
      );
    case "fresh-drink":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="100" rx="28" ry="8" fill="rgba(20,33,61,0.12)" />
          <path d="M36 38H84L77 96C76.5 99 74 101 71 101H49C46 101 43.5 99 43 96L36 38Z" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M38 52H82L77 95C76.5 98 74 99 71 99H49C46 99 43.5 98 43 95L38 52Z" fill="#F59E0B" />
          <rect x="45" y="56" width="12" height="12" rx="3" fill="#FFFBEB" opacity="0.85" transform="rotate(-12 45 56)" />
          <rect x="62" y="60" width="12" height="12" rx="3" fill="#FFFBEB" opacity="0.85" transform="rotate(10 62 60)" />
          <line x1="68" y1="16" x2="58" y2="62" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="82" cy="38" r="10" fill="#84CC16" stroke="#365314" strokeWidth="2" />
        </svg>
      );
    case "fried-snack":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="95" rx="42" ry="10" fill="rgba(20,33,61,0.12)" />
          <ellipse cx="60" cy="74" rx="44" ry="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="30" y="56" width="24" height="16" rx="6" fill="#F59E0B" stroke="#B45309" strokeWidth="2" transform="rotate(-12 30 56)" />
          <rect x="52" y="48" width="26" height="17" rx="6" fill="#FBBF24" stroke="#B45309" strokeWidth="2" transform="rotate(8 52 48)" />
          <rect x="44" y="64" width="28" height="16" rx="6" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          <path d="M78 62C84 54 92 60 88 68C84 74 74 70 78 62Z" fill="#EF4444" />
        </svg>
      );
    case "soup-bowl":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="40" ry="10" fill="rgba(20,33,61,0.12)" />
          <path d="M20 56C20 80 37 94 60 94C83 94 100 80 100 56H20Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="60" cy="56" rx="40" ry="13" fill="#FDE047" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="46" cy="56" r="7" fill="#F97316" />
          <circle cx="64" cy="53" r="6" fill="#22C55E" />
          <circle cx="74" cy="59" r="7" fill="#EF4444" />
          <path d="M44 36C42 30 48 26 46 20" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M60 34C58 28 64 24 62 18" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M76 36C74 30 80 26 78 20" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "stir-fry":
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="95" rx="42" ry="10" fill="rgba(20,33,61,0.12)" />
          <ellipse cx="60" cy="70" rx="44" ry="22" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="60" cy="68" rx="34" ry="15" fill="#DCFCE7" />
          <circle cx="46" cy="66" r="9" fill="#22C55E" />
          <circle cx="62" cy="62" r="10" fill="#16A34A" />
          <circle cx="74" cy="68" r="8" fill="#F97316" />
          <ellipse cx="56" cy="74" rx="12" ry="6" fill="#B45309" />
          <circle cx="42" cy="58" r="4" fill="#EF4444" />
        </svg>
      );
    case "rice-dish":
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
          <ellipse cx="60" cy="96" rx="44" ry="10" fill="rgba(20,33,61,0.12)" />
          <ellipse cx="60" cy="70" rx="45" ry="23" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="60" cy="68" rx="39" ry="18" fill="#FEF3C7" />
          <circle cx="60" cy="58" r="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="56" cy="54" r="2" fill="#16A34A" />
          <circle cx="64" cy="57" r="2" fill="#16A34A" />
          <circle cx="60" cy="48" r="2" fill="#EF4444" />
          <circle cx="38" cy="66" r="9" fill="#EF4444" />
          <ellipse cx="82" cy="66" rx="10" ry="7" fill="#92400E" />
          <circle cx="44" cy="52" r="7" fill="#4ADE80" />
          <circle cx="76" cy="50" r="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="76" cy="50" r="4" fill="#F59E0B" />
        </svg>
      );
  }
}

function renderArtwork(key: string, type: "tool" | "ingredient"): React.ReactNode {
  switch (key) {
    // 14 Kitchen Tools
    case "wajan":
      return (
        <>
          <path d="M9 24C9 31 14 35 21 35C28 35 33 31 33 24H9Z" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
          <ellipse cx="21" cy="24" rx="12" ry="3.2" fill="#64748B" stroke="#0F172A" strokeWidth="1.5" />
          <path d="M33 23L41 18" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case "teflon":
      return (
        <>
          <rect x="8" y="24" width="24" height="7" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.6" />
          <ellipse cx="20" cy="24" rx="12" ry="2.8" fill="#475569" stroke="#0F172A" strokeWidth="1.4" />
          <path d="M32 25L41 21" stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round" />
        </>
      );
    case "panci":
      return (
        <>
          <path d="M12 20H36V33C36 35.2 34.2 37 32 37H16C13.8 37 12 35.2 12 33V20Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M9 22H12M36 22H39" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11 19C11 15.5 16.5 14 24 14C31.5 14 37 15.5 37 19H11Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.6" />
          <circle cx="24" cy="12" r="2" fill="#1E293B" />
        </>
      );
    case "rice-cooker":
      return (
        <>
          <rect x="11" y="16" width="26" height="21" rx="5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M12 16C12 12.5 17 11 24 11C31 11 36 12.5 36 16H12Z" fill="#EC4899" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="19" y="23" width="10" height="8" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1.2" />
          <circle cx="24" cy="27" r="2" fill="#EF4444" />
        </>
      );
    case "kompor":
      return (
        <>
          <rect x="9" y="27" width="30" height="10" rx="3" fill="#475569" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="16" cy="32" r="2" fill="#F97316" />
          <circle cx="32" cy="32" r="2" fill="#F97316" />
          <path d="M15 26H33" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M24 13C20 17 19 21 21 24C22.5 24 23.5 22.5 24 21C24.5 22.5 25.5 24 27 24C29 21 28 17 24 13Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
        </>
      );
    case "spatula":
      return (
        <g transform="rotate(-30 24 24)">
          <rect x="18" y="8" width="12" height="15" rx="3" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
          <line x1="21" y1="12" x2="21" y2="19" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="24" y1="12" x2="24" y2="19" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="27" y1="12" x2="27" y2="19" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="24" y1="23" x2="24" y2="39" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );
    case "pisau":
      return (
        <>
          <rect x="10" y="18" width="28" height="20" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
          <circle cx="14" cy="22" r="1.5" fill="#FEF3C7" />
          <g transform="rotate(-25 26 24)">
            <path d="M16 14H31V21C26 22 20 21 16 18V14Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.6" />
            <rect x="31" y="14" width="8" height="4" rx="1.5" fill="#1E293B" />
          </g>
        </>
      );
    case "ulekan":
      return (
        <>
          <path d="M10 24H38C38 32 32 37 24 37C16 37 10 32 10 24Z" fill="#78716C" stroke="#292524" strokeWidth="1.8" />
          <ellipse cx="24" cy="24" rx="14" ry="4" fill="#A8A29E" stroke="#292524" strokeWidth="1.6" />
          <path d="M27 24L35 12" stroke="#57534E" strokeWidth="4.5" strokeLinecap="round" />
        </>
      );
    case "blender":
      return (
        <>
          <rect x="16" y="29" width="16" height="9" rx="2.5" fill="#16A34A" stroke="#14532D" strokeWidth="1.6" />
          <path d="M16 14H32L29 29H19L16 14Z" fill="#DCFCE7" stroke="#14532D" strokeWidth="1.6" />
          <rect x="15" y="11" width="18" height="3.5" rx="1.5" fill="#1E293B" />
          <circle cx="24" cy="33.5" r="2" fill="#FFFFFF" />
        </>
      );
    case "kukusan":
      return (
        <>
          <rect x="13" y="25" width="22" height="12" rx="2.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.6" />
          <rect x="13" y="16" width="22" height="9" rx="2" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.6" />
          <path d="M12 16C12 13 17 11.5 24 11.5C31 11.5 36 13 36 16H12Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.5" />
          <path d="M19 9C18 7 20 6 19 4M24 8C23 6 25 5 24 3M29 9C28 7 30 6 29 4" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" />
        </>
      );
    case "whisk":
      return (
        <g transform="rotate(25 24 24)">
          <rect x="22" y="27" width="4" height="13" rx="2" fill="#4C1D95" />
          <ellipse cx="24" cy="18" rx="7" ry="10" stroke="#6D28D9" strokeWidth="1.8" />
          <ellipse cx="24" cy="18" rx="3.5" ry="10" stroke="#6D28D9" strokeWidth="1.6" />
          <line x1="24" y1="8" x2="24" y2="28" stroke="#6D28D9" strokeWidth="1.6" />
        </g>
      );
    case "mangkuk":
      return (
        <>
          <path d="M10 22H38C38 31 32 36 24 36C16 36 10 31 10 22Z" fill="#FDE047" stroke="#713F12" strokeWidth="1.8" />
          <ellipse cx="24" cy="22" rx="14" ry="3.5" fill="#FEF08A" stroke="#713F12" strokeWidth="1.5" />
          <path d="M29 21L37 11" stroke="#94A3B8" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );
    case "saringan":
      return (
        <>
          <path d="M13 21H33C33 29 28.5 33 23 33C17.5 33 13 29 13 21Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.8" />
          <path d="M16 25H30M18 29H28M23 21V33" stroke="#0284C7" strokeWidth="1.1" />
          <line x1="33" y1="21" x2="41" y2="17" stroke="#0C4A6E" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case "oven":
      return (
        <>
          <rect x="9" y="13" width="30" height="23" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="13" y="18" width="16" height="13" rx="2" fill="#FDE68A" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="34" cy="20" r="1.8" fill="#EF4444" />
          <circle cx="34" cy="26" r="1.8" fill="#F59E0B" />
        </>
      );

    // 20 Common Ingredients
    case "beras":
      return (
        <>
          <path d="M11 24H37C37 32 31 36 24 36C17 36 11 32 11 24Z" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
          <path d="M13 24C13 17 18 14 24 14C30 14 35 17 35 24H13Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <circle cx="20" cy="20" r="1.2" fill="#94A3B8" />
          <circle cx="26" cy="18" r="1.2" fill="#94A3B8" />
        </>
      );
    case "telur":
      return (
        <>
          <path d="M21 11C16 11 12 18 12 25C12 31 16 35 21 35C26 35 30 31 30 25C30 18 26 11 21 11Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" />
          <ellipse cx="30" cy="30" rx="8" ry="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <circle cx="30" cy="30" r="3.5" fill="#F59E0B" />
        </>
      );
    case "ayam":
      return (
        <g transform="rotate(-25 24 24)">
          <path d="M13 19C13 13 22 11 27 16C30 19 29 25 25 27L16 25C13.5 24 13 21.5 13 19Z" fill="#D97706" stroke="#78350F" strokeWidth="1.6" />
          <path d="M26 24L35 29" stroke="#FEF3C7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="36" cy="30" r="2.2" fill="#FEF3C7" />
        </g>
      );
    case "daging":
      return (
        <>
          <path d="M11 20C11 14 18 12 28 14C35 15.5 38 21 36 28C34 34 26 36 18 34C12 32.5 11 26 11 20Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.6" />
          <path d="M16 21C20 18 28 19 31 23" stroke="#FECACA" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="27" r="2.5" fill="#FEF2F2" />
        </>
      );
    case "ikan":
      return (
        <>
          <path d="M10 24C14 16 25 15 33 22L39 17V31L33 26C25 33 14 32 10 24Z" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1.6" />
          <circle cx="16" cy="22.5" r="1.6" fill="#0F172A" />
        </>
      );
    case "tahu-tempe":
      return (
        <>
          <rect x="10" y="18" width="16" height="16" rx="3" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.6" />
          <rect x="22" y="13" width="16" height="16" rx="3" fill="#FDE68A" stroke="#92400E" strokeWidth="1.6" />
          <circle cx="27" cy="19" r="1.3" fill="#92400E" />
          <circle cx="32" cy="23" r="1.3" fill="#92400E" />
        </>
      );
    case "mie":
      return (
        <>
          <rect x="11" y="16" width="26" height="16" rx="6" fill="#FACC15" stroke="#854D0E" strokeWidth="1.6" />
          <path d="M14 21C17 18 20 24 23 21C26 18 29 24 34 21" stroke="#A16207" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 27C17 24 20 30 23 27C26 24 29 30 34 27" stroke="#A16207" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "bawang-merah":
      return (
        <>
          <path d="M24 10C22 14 14 18 14 27C14 33 18.5 37 24 37C29.5 37 34 33 34 27C34 18 26 14 24 10Z" fill="#A855F7" stroke="#581C87" strokeWidth="1.6" />
          <path d="M24 11V37" stroke="#E9D5FF" strokeWidth="1.2" />
        </>
      );
    case "bawang-putih":
      return (
        <>
          <path d="M24 10C21 15 13 19 13 28C13 33.5 18 37 24 37C30 37 35 33.5 35 28C35 19 27 15 24 10Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.6" />
          <path d="M20 17C18 23 18 30 20 36M28 17C30 23 30 30 28 36" stroke="#CBD5E1" strokeWidth="1.4" />
        </>
      );
    case "cabai":
      return (
        <>
          <path d="M31 14C31 24 25 34 14 36C18 30 22 23 24 14C25 12 29 12 31 14Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
          <path d="M28 13C29 10 31 9 33 10" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case "sayur":
      return (
        <>
          <path d="M24 36V18" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M24 28C15 27 12 18 17 12C23 12 26 19 24 28Z" fill="#4ADE80" stroke="#15803D" strokeWidth="1.5" />
          <path d="M24 26C33 25 36 16 31 10C25 10 22 17 24 26Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.5" />
        </>
      );
    case "tomat":
      return (
        <>
          <circle cx="24" cy="26" r="11.5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.6" />
          <path d="M24 14L21 10M24 14L27 10M24 14V18" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "wortel":
      return (
        <g transform="rotate(30 24 24)">
          <path d="M19 15H29L24 39L19 15Z" fill="#F97316" stroke="#9A3412" strokeWidth="1.6" />
          <path d="M24 15V9M21 15L19 10M27 15L29 10" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case "kecap":
      return (
        <>
          <rect x="19" y="10" width="10" height="5" rx="1.5" fill="#DC2626" />
          <path d="M18 15H30L32 22V36C32 37.5 30.8 38.5 29.5 38.5H18.5C17.2 38.5 16 37.5 16 36V22L18 15Z" fill="#292524" stroke="#0F172A" strokeWidth="1.6" />
          <rect x="19" y="23" width="10" height="9" rx="1.5" fill="#FEF3C7" />
        </>
      );
    case "minyak":
      return (
        <>
          <rect x="20" y="9" width="8" height="4.5" rx="1" fill="#F97316" />
          <path d="M17 15H31L33 21V36C33 37.5 31.8 38.5 30.5 38.5H17.5C16.2 38.5 15 37.5 15 36V21L17 15Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.6" />
          <rect x="18" y="24" width="12" height="7" rx="1.5" fill="#FFFFFF" />
        </>
      );
    case "garam-gula":
      return (
        <>
          <rect x="14" y="17" width="20" height="19" rx="4" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
          <rect x="16" y="12" width="16" height="5" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1.4" />
          <circle cx="20" cy="26" r="1.5" fill="#64748B" />
          <circle cx="24" cy="29" r="1.5" fill="#64748B" />
          <circle cx="28" cy="25" r="1.5" fill="#64748B" />
        </>
      );
    case "santan":
      return (
        <>
          <path d="M14 15L24 10L34 15V37H14V15Z" fill="#FFFFFF" stroke="#0E7490" strokeWidth="1.6" />
          <circle cx="24" cy="26" r="6" fill="#22C55E" />
          <circle cx="24" cy="26" r="3" fill="#FFFFFF" />
        </>
      );
    case "tepung":
      return (
        <>
          <path d="M15 15H33L35 37H13L15 15Z" fill="#F5F5F4" stroke="#57534E" strokeWidth="1.6" />
          <path d="M17 11H31L30 15H18L17 11Z" fill="#D6D3D1" stroke="#57534E" strokeWidth="1.4" />
          <rect x="18" y="22" width="12" height="8" rx="2" fill="#F59E0B" />
        </>
      );
    case "susu":
      return (
        <>
          <path d="M15 16L21 10L29 10L33 16V37H15V16Z" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <rect x="15" y="22" width="18" height="8" fill="#3B82F6" />
        </>
      );
    case "kopi-teh":
      return (
        <>
          <path d="M13 20H32V29C32 33 28.5 36 22.5 36C16.5 36 13 33 13 29V20Z" fill="#78350F" stroke="#451A03" strokeWidth="1.6" />
          <path d="M32 22H35C36.8 22 38 23.2 38 25C38 26.8 36.8 28 35 28H32" stroke="#451A03" strokeWidth="2" />
          <path d="M19 15C18 13 20 11 19 9M25 15C24 13 26 11 25 9" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    default:
      return type === "tool" ? (
        <path d="M16 14L32 34M32 14L16 34" stroke="#14213D" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <circle cx="24" cy="24" r="10" fill="#4ADE80" stroke="#14532D" strokeWidth="1.8" />
      );
  }
}

export function CatalogItemIcon({
  imageKey,
  type,
  className = "w-10 h-10",
}: {
  imageKey: string;
  type: "tool" | "ingredient";
  className?: string;
}) {
  const bgMap: Record<string, string> = {
    wajan: "#E2E8F0",
    teflon: "#DBEAFE",
    panci: "#E0E7FF",
    "rice-cooker": "#FCE7F3",
    kompor: "#FFEDD5",
    spatula: "#FEF3C7",
    pisau: "#F1F5F9",
    ulekan: "#E7E5E4",
    blender: "#DCFCE7",
    kukusan: "#CFFAFE",
    whisk: "#EDE9FE",
    mangkuk: "#FEF9C3",
    saringan: "#E0F2FE",
    oven: "#FEE2E2",
    beras: "#FEF3C7",
    telur: "#FFEDD5",
    ayam: "#FEE2E2",
    daging: "#FCE7F3",
    ikan: "#DBEAFE",
    "tahu-tempe": "#FEF9C3",
    mie: "#FEF08A",
    "bawang-merah": "#F3E8FF",
    "bawang-putih": "#F1F5F9",
    cabai: "#FEE2E2",
    sayur: "#DCFCE7",
    tomat: "#FFEDD5",
    wortel: "#FFEDD5",
    kecap: "#E7E5E4",
    minyak: "#FEF9C3",
    "garam-gula": "#F8FAFC",
    santan: "#ECFEFF",
    tepung: "#F5F5F4",
    susu: "#EFF6FF",
    "kopi-teh": "#E7E5E4",
  };

  const bg = bgMap[imageKey] || (type === "tool" ? "#E2E8F0" : "#DCFCE7");

  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill={bg} />
      {renderArtwork(imageKey, type)}
    </svg>
  );
}
