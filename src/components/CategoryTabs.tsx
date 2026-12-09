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
// ---------------------------------------------------------------------------
const PLATFORMS = [
  {
    id: "reddit",
    label: "Reddit",
    count: "16",
    icon: <SmartToyIcon className="!text-[20px]" />,
  },
  {
    id: "instagram",
    label: "Instagram",
    count: "6",
    icon: <PhotoCameraIcon className="!text-[20px]" />,
  },
  {
    id: "facebook",
    label: "Facebook",
    count: "5",
    icon: <PeopleIcon className="!text-[20px]" />,
  },
  {
    id: "twitter",
    label: "X (Twitter)",
    count: "2",
    // Plain letter X as text — not the trademarked 𝕏 logo glyph.
    icon: <span className="text-base font-black leading-none">X</span>,
  },
  {
    id: "tiktok",
    label: "TikTok",
    count: "6",
    icon: <MusicNoteIcon className="!text-[20px]" />,
  },
  {
    id: "youtube",
    label: "YouTube",
    count: "1",
    icon: <PlayArrowIcon className="!text-[20px]" />,
  },
  {
    id: "discord",
    label: "Discord",
    count: "1",
    icon: <ForumIcon className="!text-[20px]" />,
  },
  {
    id: "gamepass",
    label: "Game Pass",
    count: "4",
    icon: <SportsEsportsIcon className="!text-[20px]" />,
  },
  {
    id: "playstation",
    label: "PlayStation",
    count: "1",
    icon: <VideogameAssetIcon className="!text-[20px]" />,
  },
  {
    id: "other",
    label: "Other",
    count: "200+",
    icon: <GridViewIcon className="!text-[20px]" />,
  },
] as const;

export default function CategoryTabs({ selectedPlatform, onSelectPlatform }: CategoryTabsProps) {
  const { showToast } = useCart();

  // Platforms with live inventory — only "Other" is still coming soon.
  const ACTIVE_IDS = [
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
      {/* Platform row: one white rounded card holding the platform chips. */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-2.5 sm:p-3 flex flex-wrap items-center gap-2">
        {PLATFORMS.map(({ id, label, count, icon }) => {
          const isActive = selectedPlatform === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleTabClick(id)}
              aria-pressed={isActive}
              aria-label={`${label} — ${count} accounts`}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${
                isActive
                  ? "bg-beige border-brand-500/40 text-brand-500"
                  : "bg-white border-gray-200 text-gray-700 hover:border-brand-500 hover:text-brand-500"
              }`}
            >
              <span className={isActive ? "text-brand-500" : "text-gray-500"}>{icon}</span>
              <span>{label}</span>
              <span
                className={`font-semibold ${isActive ? "text-brand-500/70" : "text-gray-400"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
