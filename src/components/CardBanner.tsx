"use client";

import React from "react";
import Image from "next/image";
import PlatformIcon from "./PlatformIcon";

type BannerTheme =
  | "volcano"
  | "cosmic"
  | "bull_growth"
  | "mountains"
  | "synthwave"
  | "candlestick"
  | "reddit"
  | "instagram"
  | "facebook"
  | "tiktok"
  | "x"
  | "youtube"
  | "discord"
  | "gamepass"
  | "playstation";

interface CardBannerProps {
  theme?: BannerTheme | string;
  className?: string;
  /** Set to true only when this banner is the LCP element (e.g. first card above the fold) */
  isPriority?: boolean;
  /** Sizing variant: "card" is the listing-card banner, "large" the detail-page
      gallery banner, "thumb" a small gallery thumbnail. */
  variant?: "card" | "large" | "thumb";
  /** Listing id — makes each card's banner visually distinct (hue shift +
      brand mark placement) instead of one identical image repeated on
      every card of a platform. */
  seed?: string;
}

const PLATFORM_THEMES = new Set([
  "reddit", "instagram", "facebook", "tiktok", "x",
  "youtube", "discord", "gamepass", "playstation",
]);

function seedHash(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

const THEME_BANNER_MAP: Record<string, { src: string; alt: string }> = {
  volcano: {
    src: "/banners/volcano.jpg",
    alt: "High Trust Reddit Account — volcanic landscape banner",
  },
  cosmic: {
    src: "/banners/cosmic.jpg",
    alt: "Organic Discussion Account — cosmic space banner",
  },
  bull_growth: {
    src: "/banners/bull_growth.jpg",
    alt: "Top Tier Authority Account — bull growth chart banner",
  },
  mountains: {
    src: "/banners/mountains.jpg",
    alt: "Niche Community Account — alpine mountains banner",
  },
  synthwave: {
    src: "/banners/synthwave.jpg",
    alt: "Vintage 7-Year Club Account — synthwave sunset banner",
  },
  candlestick: {
    src: "/banners/candlestick.jpg",
    alt: "Starter Discussion Profile — candlestick chart banner",
  },
  // Original, copyright-free platform banners (generated for AccoMarket, Dec 2026)
  reddit: {
    src: "/banners/reddit.jpg",
    alt: "Reddit account — orange community discussion banner",
  },
  instagram: {
    src: "/banners/instagram.jpg",
    alt: "Instagram account — photo creator banner",
  },
  facebook: {
    src: "/banners/facebook.jpg",
    alt: "Facebook account — community and friends banner",
  },
  tiktok: {
    src: "/banners/tiktok.jpg",
    alt: "TikTok account — neon music and video banner",
  },
  x: {
    src: "/banners/x.jpg",
    alt: "X account — trending posts banner",
  },
  youtube: {
    src: "/banners/youtube.jpg",
    alt: "YouTube Premium — video subscription banner",
  },
  discord: {
    src: "/banners/discord.jpg",
    alt: "Discord Nitro — gaming chat banner",
  },
  gamepass: {
    src: "/banners/gamepass.jpg",
    alt: "Xbox Game Pass — gaming library banner",
  },
  playstation: {
    src: "/banners/playstation.jpg",
    alt: "PlayStation Plus — gaming membership banner",
  },
};

export default function CardBanner({ theme = "volcano", className = "", isPriority = false, variant = "card", seed }: CardBannerProps) {
  const banner = THEME_BANNER_MAP[theme] ?? THEME_BANNER_MAP.volcano;
  const hash = seedHash(seed ?? theme);
  const hueShift = (hash % 37) - 18; // -18deg .. +18deg per listing
  const isPlatform = PLATFORM_THEMES.has(theme);
  const variantClasses =
    variant === "large"
      ? "h-56 sm:h-80 rounded-2xl"
      : variant === "thumb"
        ? "h-16 sm:h-20 rounded-xl"
        : "h-32 sm:h-[125px] rounded-t-2xl";
  const sizes =
    variant === "large"
      ? "(max-width: 1024px) 100vw, 800px"
      : variant === "thumb"
        ? "120px"
        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

  return (
    <div
      className={`relative w-full overflow-hidden select-none bg-navy ${variantClasses} ${className}`}
    >
      <Image
        src={banner.src}
        alt={banner.alt}
        fill
        sizes={sizes}
        // Only mark as priority if this is genuinely the LCP image.
        // Setting priority=true on every card hurts performance by pre-fetching
        // images that are far below the fold.
        priority={isPriority}
        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        style={{ filter: `hue-rotate(${hueShift}deg) saturate(${1 + (hash % 5) * 0.06})` }}
      />
      {isPlatform && (
        <div
          className="absolute bottom-2.5 right-2.5 z-10 flex items-center justify-center rounded-full bg-black/30 p-2 backdrop-blur-[2px]"
          aria-hidden="true"
        >
          <PlatformIcon platform={theme} size={variant === "large" ? 34 : 22} color="#FFFFFF" />
        </div>
      )}
      {/* Subtle vignette for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/10 pointer-events-none" aria-hidden="true" />
    </div>
  );
}
