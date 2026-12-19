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

export function CatalogItemIcon({
  imageKey,
  type,
  className = "w-10 h-10",
}: {
  imageKey: string;
  type: "tool" | "ingredient";
  className?: string;
}) {
  const palette: Record<string, { bg: string; fg: string; label: string }> = {
    wajan: { bg: "#E2E8F0", fg: "#1E293B", label: "WJ" },
    teflon: { bg: "#DBEAFE", fg: "#1E3A8A", label: "TF" },
    panci: { bg: "#E0E7FF", fg: "#312E81", label: "PC" },
    "rice-cooker": { bg: "#FCE7F3", fg: "#831843", label: "RC" },
    kompor: { bg: "#FFEDD5", fg: "#9A3412", label: "KP" },
    spatula: { bg: "#FEF3C7", fg: "#92400E", label: "SP" },
    pisau: { bg: "#F1F5F9", fg: "#334155", label: "PS" },
    ulekan: { bg: "#E7E5E4", fg: "#44403C", label: "UL" },
    blender: { bg: "#DCFCE7", fg: "#14532D", label: "BL" },
    kukusan: { bg: "#CFFAFE", fg: "#164E63", label: "KK" },
    whisk: { bg: "#EDE9FE", fg: "#4C1D95", label: "WH" },
    mangkuk: { bg: "#FEF9C3", fg: "#713F12", label: "MK" },
    saringan: { bg: "#E0F2FE", fg: "#0C4A6E", label: "SR" },
    oven: { bg: "#FEE2E2", fg: "#7F1D1D", label: "OV" },
    beras: { bg: "#FEF3C7", fg: "#78350F", label: "NS" },
    telur: { bg: "#FFEDD5", fg: "#9A3412", label: "TL" },
    ayam: { bg: "#FEE2E2", fg: "#991B1B", label: "AY" },
    daging: { bg: "#FCE7F3", fg: "#831843", label: "DG" },
    ikan: { bg: "#DBEAFE", fg: "#1E40AF", label: "IK" },
    "tahu-tempe": { bg: "#FEF9C3", fg: "#854D0E", label: "TT" },
    mie: { bg: "#FEF08A", fg: "#713F12", label: "MI" },
    "bawang-merah": { bg: "#F3E8FF", fg: "#6B21A8", label: "BM" },
    "bawang-putih": { bg: "#F1F5F9", fg: "#334155", label: "BP" },
    cabai: { bg: "#FEE2E2", fg: "#DC2626", label: "CB" },
    sayur: { bg: "#DCFCE7", fg: "#15803D", label: "SY" },
    tomat: { bg: "#FFEDD5", fg: "#C2410C", label: "TM" },
    wortel: { bg: "#FFEDD5", fg: "#EA580C", label: "WR" },
    kecap: { bg: "#E7E5E4", fg: "#292524", label: "KC" },
    minyak: { bg: "#FEF9C3", fg: "#CA8A04", label: "MY" },
    "garam-gula": { bg: "#F8FAFC", fg: "#475569", label: "GR" },
    santan: { bg: "#ECFEFF", fg: "#0E7490", label: "SN" },
    tepung: { bg: "#F5F5F4", fg: "#57534E", label: "TP" },
    susu: { bg: "#EFF6FF", fg: "#1D4ED8", label: "SS" },
    "kopi-teh": { bg: "#E7E5E4", fg: "#451A03", label: "KT" },
  };

  const info = palette[imageKey] || {
    bg: type === "tool" ? "#E2E8F0" : "#DCFCE7",
    fg: "#14213D",
    label: imageKey.slice(0, 2).toUpperCase(),
  };

  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill={info.bg} />
      {type === "tool" ? (
        <g stroke={info.fg} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="22" cy="24" r="9" />
          <path d="M29 31L36 38" />
        </g>
      ) : (
        <g stroke={info.fg} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 13C18 13 14 19 14 25C14 31 18.5 35 24 35C29.5 35 34 31 34 25C34 19 30 13 24 13Z" />
          <path d="M24 13C24 10 27 9 29 10" />
        </g>
      )}
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fill={info.fg}
        fontSize="8.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        {info.label}
      </text>
    </svg>
  );
}
