
"use client";

import React, { useState } from "react";
import Link from "next/link";
import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CardBanner from "./CardBanner";
import PlatformIcon from "./PlatformIcon";
import type { Account } from "@/types";

interface HeroProps {
  onSearch: (query: string) => void;
  onPopularSelect: (platformId: string) => void;
  activePlatform?: string;
  featuredReddit?: Account;
  featuredInstagram?: Account;
}

// Popular chips from the mockup — each one filters the marketplace to that platform.
const POPULAR_CHIPS: { label: string; platformId: string }[] = [
  { label: "Reddit Accounts", platformId: "reddit" },
  { label: "Instagram Accounts", platformId: "instagram" },
  { label: "Facebook Pages", platformId: "facebook" },
  { label: "Game Pass", platformId: "gamepass" },
];

const PLATFORM_LABELS: Record<string, string> = {
  reddit: "Reddit",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  x: "X",
  youtube: "YouTube",
  discord: "Discord",
  gamepass: "Game Pass",
  playstation: "PlayStation Plus",
};

// One floating account card, as in the mockup: banner image, Available pill,
// title, platform, Karma (Reddit only) / Followers, Age, green price + arrow.
function HeroAccountCard({
  account,
  tilt,
}: {
  account: Account;
  tilt: string;
}) {
  const isReddit = (account.platform ?? "reddit") === "reddit";
  const metric = isReddit
    ? { label: "Karma", value: account.totalKarmaDisplay ?? account.totalKarma.toLocaleString() }
    : {
        label: "Followers",
        value: account.followersDisplay ?? account.totalKarmaDisplay ?? "—",
      };
  const platformLabel = PLATFORM_LABELS[account.platform ?? "reddit"] ?? "Reddit";

  return (
    <Link
      href={`/listing?id=${account.id}`}
      aria-label={`View ${account.title} — $${account.price.toFixed(2)}`}
      className={`block w-[148px] min-[400px]:w-[168px] sm:w-[250px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden shrink-0 transition-transform duration-200 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${tilt}`}
    >
      <div className="relative">
        <CardBanner theme={account.bannerTheme ?? "volcano"} seed={account.id} />
        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success text-white text-[11px] font-bold shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
          Available
        </span>
      </div>
      <div className="p-2.5 sm:p-3.5">
        <p className="text-sm font-bold text-navy leading-snug line-clamp-1">{account.title}</p>
        <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
          <PlatformIcon platform={account.platform ?? "reddit"} size={13} />
          {platformLabel} Account
        </p>
        <div className="grid grid-cols-2 gap-2 mt-2.5 text-center">
          <div>
            <p className="text-[11px] text-gray-400 font-semibold">{metric.label}</p>
            <p className="text-[13px] sm:text-sm font-bold text-navy">{metric.value}</p>
          </div>
          <div>
            <p className="text-[11px] text-gray-400 font-semibold">Age</p>
            <p className="text-[13px] sm:text-sm font-bold text-navy">{account.ageDisplay}</p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-base sm:text-lg font-bold text-success">${account.price.toFixed(2)}</span>
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-brand-500 text-brand-500 flex items-center justify-center shrink-0">
            <ArrowForwardIcon className="!text-[16px]" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function Hero({
  onSearch,
  onPopularSelect,
  activePlatform,
  featuredReddit,
  featuredInstagram,
}: HeroProps) {
  const [searchInput, setSearchInput] = useState("");

  // Live search — fires on every keystroke (not just on submit)
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInput(value);
    onSearch(value);
  };

  // Keep form submit for keyboard Enter convenience
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
    document.getElementById("all-accounts")?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePopularClick = (platformId: string) => {
    onPopularSelect(platformId);
    document.getElementById("all-accounts")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden border-b border-brand-100/60 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:py-20"
      style={{ background: "linear-gradient(115deg, #FFF8F2 0%, #FDF0E6 45%, #FBE9DB 100%)" }}
      aria-labelledby="hero-heading"
    >
      {/* Background ambient blob */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none"
        style={{ background: "radial-gradient(circle at 60% 50%, #FFD1BD 0%, rgba(255,209,189,0) 70%)" }}
        aria-hidden="true"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-brand-500 uppercase">
              — Digital Marketplace —
            </p>

            <h1 id="hero-heading" className="text-[32px] min-[400px]:text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-navy leading-[1.12] tracking-tight">
              <span className="block">Discover digital assets.</span>
              <span className="block text-brand-500">Find the right offer.</span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg max-w-xl leading-relaxed">
              Find high-quality,{" "}
              <span className="font-semibold text-navy">verified</span> digital
              accounts across Reddit, Instagram, Facebook, X, TikTok and more. Fast, secure
              and easy — every purchase protected by escrow.
            </p>

            {/* Search Bar — live onChange + submit */}
            <form onSubmit={handleSearchSubmit} className="pt-2" role="search">
              <div className="bg-white rounded-2xl p-1.5 sm:p-2 pl-4 sm:pl-5 shadow-md border border-beige flex items-center gap-2 sm:gap-3 max-w-xl">
                <label htmlFor="hero-search" className="sr-only">
                  Search accounts
                </label>
                <SearchIcon className="text-gray-400 !text-[20px] sm:!text-[24px] shrink-0" aria-hidden="true" />
                <input
                  id="hero-search"
                  type="search"
                  value={searchInput}
                  onChange={handleSearchChange}
                  placeholder="Search for Reddit, Instagram, Facebook and more..."
                  autoComplete="off"
                  className="w-full min-w-0 bg-transparent border-none text-gray-800 placeholder-gray-400 text-xs sm:text-base focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 sm:px-7 py-2.5 sm:py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs sm:text-base transition-all shadow-xs shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Popular chips — each filters the marketplace to that platform */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="text-gray-500 font-semibold mr-1">Popular:</span>
              {POPULAR_CHIPS.map((chip) => {
                const isActive = activePlatform === chip.platformId;
                return (
                  <button
                    key={chip.platformId}
                    type="button"
                    onClick={() => handlePopularClick(chip.platformId)}
                    aria-pressed={isActive}
                    className={`px-3 py-1 rounded-full font-medium transition-colors shadow-2xs cursor-pointer border focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none inline-flex items-center gap-1.5 ${
                      isActive
                        ? "bg-brand-500 text-white border-brand-500"
                        : "bg-white border-gray-200 text-gray-600 hover:border-brand-500 hover:text-brand-500"
                    }`}
                  >
                    <PlatformIcon
                      platform={chip.platformId}
                      size={13}
                      color={isActive ? "#ffffff" : undefined}
                    />
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column — two tilted floating account cards, as in the mockup.
              Real accounts from the catalog: top Reddit account by karma and
              top Instagram account by followers. */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <div className="relative flex items-start justify-center py-4 lg:py-8">
              {featuredReddit && (
                <HeroAccountCard account={featuredReddit} tilt="sm:-rotate-3" />
              )}
              {featuredInstagram && (
                <div className="relative z-10 -ml-2 min-[400px]:-ml-4 sm:-ml-6 mt-6 sm:mt-12">
                  <HeroAccountCard account={featuredInstagram} tilt="sm:rotate-3" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

