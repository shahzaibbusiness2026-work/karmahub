// ---------------------------------------------------------------------------
// PlatformIcon — one shared, instantly recognisable brand glyph per
// platform, used in the platform tiles, hero Popular chips, card platform
// badges and tab headings alike.
//
// Source: react-icons (Font Awesome brand glyphs — vector icons from the
// icon set, no image files, no photos, no downloaded logos). FaXTwitter
// lives in react-icons/fa6; the rest in react-icons/fa (verified against
// the 5.7.0 type definitions before adding).
// Brand colours are the platforms' own: Reddit orange, Instagram pink,
// Facebook blue, TikTok/X black, YouTube red, Discord purple,
// Game Pass Xbox green, PlayStation blue.
// ---------------------------------------------------------------------------

import React from "react";
import type { IconType } from "react-icons";
import {
  FaRedditAlien,
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaYoutube,
  FaDiscord,
  FaXbox,
  FaPlaystation,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const PLATFORM_BRAND_COLORS: Record<string, string> = {
  reddit: "#FF4500",
  instagram: "#E1306C",
  facebook: "#1877F2",
  tiktok: "#000000",
  twitter: "#000000",
  x: "#000000",
  youtube: "#FF0000",
  discord: "#5865F2",
  gamepass: "#107C10",
  playstation: "#0070D1",
};

const PLATFORM_ICONS: Record<string, IconType> = {
  reddit: FaRedditAlien,
  instagram: FaInstagram,
  facebook: FaFacebookF,
  tiktok: FaTiktok,
  twitter: FaXTwitter,
  x: FaXTwitter,
  youtube: FaYoutube,
  discord: FaDiscord,
  gamepass: FaXbox,
  playstation: FaPlaystation,
};

interface PlatformIconProps {
  /** Platform id as stored on the account ("x" and "twitter" both map to X). */
  platform: string;
  /** Icon size in px (react-icons `size` prop). */
  size?: number;
  /** Extra class names (e.g. shrink-0). Colour comes from the brand map. */
  className?: string;
  /** Override the brand colour (defaults to the platform's brand colour). */
  color?: string;
}

export default function PlatformIcon({
  platform,
  size = 22,
  className,
  color,
}: PlatformIconProps) {
  const Icon = PLATFORM_ICONS[platform] ?? null;
  if (!Icon) return null;
  return (
    <Icon
      size={size}
      color={color ?? PLATFORM_BRAND_COLORS[platform]}
      className={className}
      aria-hidden="true"
    />
  );
}
