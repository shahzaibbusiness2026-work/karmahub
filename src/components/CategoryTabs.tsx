
"use client";

import React, { useMemo } from "react";
import GridViewIcon from "@mui/icons-material/GridView";
import PlatformIcon from "./PlatformIcon";
import { useCart } from "@/context/CartContext";

interface CategoryTabsProps {
  selectedPlatform: string;
  onSelectPlatform: (id: string) => void;
}

// ---------------------------------------------------------------------------
// Platform definitions — single source of truth for this component.
// Icons are the platforms' own recognisable brand glyphs (react-icons,
// see PlatformIcon.tsx) in brand colours — a camera no longer stands in
// for Instagram, a robot for Reddit, or a music note for TikTok.
// Counts and starting prices are computed from the live catalog
// (see platformStats below) — never hardcoded.
// ---------------------------------------------------------------------------
const PLATFORMS = [
  {
    id: "all",
    label: "All",
    icon: <GridViewIcon className="!text-[22px] text-gray-500" />,
  },
  {
    id: "reddit",
    label: "Reddit",
    icon: <PlatformIcon platform="reddit" size={22} />,
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: <PlatformIcon platform="instagram" size={22} />,
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: <PlatformIcon platform="facebook" size={22} />,
  },
  {
    id: "twitter",
    label: "X",
    icon: <PlatformIcon platform="twitter" size={20} />,
  },
  {
    id: "tiktok",
    label: "TikTok",
    icon: <PlatformIcon platform="tiktok" size={22} />,
  },
  {
    id: "youtube",
    label: "YouTube",
    icon: <PlatformIcon platform="youtube" size={22} />,
  },
  {
    id: "discord",
    label: "Discord",
    icon: <PlatformIcon platform="discord" size={22} />,
  },
  {
    id: "gamepass",
    label: "Game Pass",
    icon: <PlatformIcon platform="gamepass" size={22} />,
  },
  {
    id: "playstation",
    label: "PlayStation",
    icon: <PlatformIcon platform="playstation" size={22} />,
  },
  {
    id: "other",
    label: "More",
    icon: <GridViewIcon className="!text-[22px] text-gray-500" />,
  },
] as const;

export default function CategoryTabs({ selectedPlatform, onSelectPlatform }: CategoryTabsProps) {
  const { showToast, accounts } = useCart();

  // Per-platform counts and starting prices, computed from the live
  // catalog. The "x" platform maps to the "twitter" tab, as on the
  // homepage.
  const platformStats = useMemo(() => {
    const stats = new Map<string, { count: number; minPrice: number | null }>();
    for (const acc of accounts) {
      const tabId =
        (acc.platform ?? "reddit") === "x" ? "twitter" : (acc.platform ?? "reddit");
      const entry = stats.get(tabId) ?? { count: 0, minPrice: null };
      entry.count += 1;
      entry.minPrice =
        entry.minPrice == null ? acc.price : Math.min(entry.minPrice, acc.price);
      stats.set(tabId, entry);
    }
    return stats;
  }, [accounts]);

  // Platforms with live inventory — "all" shows everything, only "other" is still coming soon.
  const ACTIVE_IDS = [
    "all",
    "reddit",
    "instagram",
    "facebook",
    "twitter",
    "tiktok",
    "youtube",
    "discord",
    "gamepass",
    "playstation",
  ] as const;

  const handleTabClick = (id: string) => {
    onSelectPlatform(id);
    if (!(ACTIVE_IDS as readonly string[]).includes(id)) {
      const name = PLATFORMS.find((p) => p.id === id)?.label ?? id;
      showToast(`${name} catalog coming soon — stay tuned!`, "info");
    }
  };

  return (
    <div id="categories">
      {/* Platform icon-tile row, as in the mockup: one tile per platform,
          icon above the label, active tile in peach/orange. Scrolls
          horizontally on small screens. */}
      <div className="flex gap-2 sm:gap-2.5 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
        {PLATFORMS.map(({ id, label, icon }) => {
          const isActive = selectedPlatform === id;
          // Real count + starting price from the live catalog (e2epic
          // "Starting From" pattern). "all" covers the whole catalog;
          // "other" has no inventory yet.
          const stats = platformStats.get(id);
          const count = id === "all" ? accounts.length : (stats?.count ?? 0);
          const minPrice =
            id === "all"
              ? accounts.length > 0
                ? Math.min(...accounts.map((a) => a.price))
                : null
              : (stats?.minPrice ?? null);
          const hasCount = count > 0;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTabClick(id)}
              aria-pressed={isActive}
              aria-label={
                hasCount && minPrice != null
                  ? `${label} — ${count} accounts, from $${minPrice.toFixed(2)}`
                  : hasCount
                    ? `${label} — ${count} accounts`
                    : label
              }
              className={`shrink-0 snap-start w-[86px] sm:w-[92px] rounded-2xl border px-1 sm:px-2 py-3 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${
                isActive
                  ? "bg-brand-50 border-brand-500 text-brand-500 shadow-xs"
                  : "bg-white border-gray-200 text-gray-700 hover:border-brand-500 hover:text-brand-500"
              }`}
            >
              {/* Brand glyph keeps its own brand colour — never greyed out. */}
              <span className="flex items-center justify-center">{icon}</span>
              <span className="text-[11px] sm:text-xs font-bold leading-tight text-center break-words">{label}</span>
              {hasCount && (
                <span
                  className={`text-[10px] font-semibold leading-none ${
                    isActive ? "text-brand-500/70" : "text-gray-400"
                  }`}
                >
                  {count}
                </span>
              )}
              {hasCount && minPrice != null && (
                <span
                  className={`text-[10px] font-semibold leading-none ${
                    isActive ? "text-brand-500/70" : "text-gray-400"
                  }`}
                >
                  from ${minPrice.toFixed(2)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

