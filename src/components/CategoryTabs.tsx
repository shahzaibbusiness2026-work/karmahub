"use client";

import React from "react";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import GridViewIcon from "@mui/icons-material/GridView";
import PeopleIcon from "@mui/icons-material/People";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import ForumIcon from "@mui/icons-material/Forum";
import VideogameAssetIcon from "@mui/icons-material/VideogameAsset";
import { useCart } from "@/context/CartContext";

interface CategoryTabsProps {
  selectedPlatform: string;
  onSelectPlatform: (id: string) => void;
}

// ---------------------------------------------------------------------------
// Platform definitions — single source of truth for this component.
// Icons are generic glyphs only: no trademarked platform logos.
// Counts are the real live-inventory counts (42 accounts total).
// ---------------------------------------------------------------------------
const PLATFORMS = [
  {
    id: "all",
    label: "All",
    count: "42",
    icon: <GridViewIcon className="!text-[22px]" />,
  },
  {
    id: "reddit",
    label: "Reddit",
    count: "16",
    icon: <SmartToyIcon className="!text-[22px]" />,
  },
  {
    id: "instagram",
    label: "Instagram",
    count: "6",
    icon: <PhotoCameraIcon className="!text-[22px]" />,
  },
  {
    id: "facebook",
    label: "Facebook",
    count: "5",
    icon: <PeopleIcon className="!text-[22px]" />,
  },
  {
    id: "twitter",
    label: "X",
    count: "2",
    // Plain letter X as text — not the trademarked 𝕏 logo glyph.
    icon: <span className="text-lg font-black leading-none">X</span>,
  },
  {
    id: "tiktok",
    label: "TikTok",
    count: "6",
    icon: <MusicNoteIcon className="!text-[22px]" />,
  },
  {
    id: "youtube",
    label: "YouTube",
    count: "1",
    icon: <PlayArrowIcon className="!text-[22px]" />,
  },
  {
    id: "discord",
    label: "Discord",
    count: "1",
    icon: <ForumIcon className="!text-[22px]" />,
  },
  {
    id: "gamepass",
    label: "Game Pass",
    count: "4",
    icon: <SportsEsportsIcon className="!text-[22px]" />,
  },
  {
    id: "playstation",
    label: "PlayStation",
    count: "1",
    icon: <VideogameAssetIcon className="!text-[22px]" />,
  },
  {
    id: "other",
    label: "More",
    count: "0",
    icon: <GridViewIcon className="!text-[22px]" />,
  },
] as const;

export default function CategoryTabs({ selectedPlatform, onSelectPlatform }: CategoryTabsProps) {
  const { showToast } = useCart();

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
        {PLATFORMS.map(({ id, label, count, icon }) => {
          const isActive = selectedPlatform === id;
          const hasCount = count !== "0";
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTabClick(id)}
              aria-pressed={isActive}
              aria-label={hasCount ? `${label} — ${count} accounts` : label}
              className={`shrink-0 snap-start w-[82px] sm:w-[92px] rounded-2xl border px-2 py-3 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${
                isActive
                  ? "bg-brand-50 border-brand-500 text-brand-500 shadow-xs"
                  : "bg-white border-gray-200 text-gray-700 hover:border-brand-500 hover:text-brand-500"
              }`}
            >
              <span className={isActive ? "text-brand-500" : "text-gray-500"}>{icon}</span>
              <span className="text-xs font-bold leading-none">{label}</span>
              {hasCount && (
                <span
                  className={`text-[10px] font-semibold leading-none ${
                    isActive ? "text-brand-500/70" : "text-gray-400"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
