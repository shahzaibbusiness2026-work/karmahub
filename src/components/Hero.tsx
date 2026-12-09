"use client";

import React, { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import BoltIcon from "@mui/icons-material/Bolt";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

interface HeroProps {
  onSearch: (query: string) => void;
  onTagSelect: (tag: string) => void;
  activeTag: string | null;
}

const QUICK_TAGS = ["1+ Year", "10K+ Karma", "Verified Email", "Active", "Low Price"] as const;
type QuickTag = (typeof QUICK_TAGS)[number];

export default function Hero({ onSearch, onTagSelect, activeTag }: HeroProps) {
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

  return (
    <section
      className="relative overflow-hidden border-b border-brand-100/60 pt-10 pb-16 lg:py-20"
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-brand-500 uppercase">
              — Digital Marketplace —
            </p>

            <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-navy leading-[1.12] tracking-tight">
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
                  placeholder="Search accounts..."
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

            {/* Quick Filter Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="text-gray-500 font-semibold mr-1">Popular:</span>
              {QUICK_TAGS.map((tag) => {
                const isActive = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onTagSelect(tag)}
                    aria-pressed={isActive}
                    className={`px-3 py-1 rounded-full font-medium transition-colors shadow-2xs cursor-pointer border focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${
                      isActive
                        ? "bg-brand-500 text-white border-brand-500"
                        : "bg-white border-gray-200 text-gray-600 hover:border-brand-500 hover:text-brand-500"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column — Snoo Card + benefit badges */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center lg:justify-end">
            
            {/* Desktop floating wrapper / Mobile centered card wrapper */}
            <div className="relative w-full max-w-md lg:max-w-[420px] xl:max-w-[460px] flex items-center justify-center py-4 lg:py-12 px-4 lg:px-8">

              {/* Central white card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-brand-100 flex flex-col items-center justify-center w-52 h-52 sm:w-60 sm:h-60 lg:w-64 lg:h-64 shrink-0 z-10">
                <div className="w-24 h-24 sm:w-28 sm:h-28 mb-3 rounded-3xl bg-brand-500 flex items-center justify-center shadow-md">
                  <svg className="w-14 h-14 sm:w-16 sm:h-16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                    <circle cx="12" cy="13.5" r="7.2" />
                    <circle cx="5.2" cy="12" r="2.2" />
                    <circle cx="18.8" cy="12" r="2.2" />
                    <path d="M12 6.3V3.6M12 3.6L14.6 4.6" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="14.6" cy="4.6" r="1.2" fill="white" />
                    <circle cx="9.6" cy="13" r="1.3" fill="#D83A2F" />
                    <circle cx="14.4" cy="13" r="1.3" fill="#D83A2F" />
                    <path d="M9.8 16.2C10.5 17.2 13.5 17.2 14.2 16.2" stroke="#D83A2F" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="text-2xl font-black tracking-tight">
                  <span className="text-navy">Acco</span>
                  <span className="text-brand-500">Market</span>
                </div>
              </div>

              {/* Desktop Only: Floating badge 1 — top right */}
              <div className="hidden xl:flex absolute top-1 -right-6 xl:-right-10 z-20 bg-white rounded-2xl p-3.5 px-4 shadow-lg border border-gray-100 items-center gap-3 hover:-translate-y-1 transition-transform duration-200">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <BoltIcon className="!text-[22px]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Verified Listings</div>
                  <div className="text-[11px] text-gray-500">High quality accounts</div>
                </div>
              </div>

              {/* Desktop Only: Floating badge 2 — middle left */}
              <div className="hidden xl:flex absolute top-1/2 -translate-y-1/2 -left-8 xl:-left-12 z-20 bg-white rounded-2xl p-3.5 px-4 shadow-lg border border-gray-100 items-center gap-3 hover:-translate-y-1 transition-transform duration-200">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <ShieldOutlinedIcon className="!text-[22px]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Secure Payments</div>
                  <div className="text-[11px] text-gray-500">Escrow protected</div>
                </div>
              </div>

              {/* Desktop Only: Floating badge 3 — bottom right */}
              <div className="hidden xl:flex absolute bottom-1 -right-4 xl:-right-8 z-20 bg-white rounded-2xl p-3.5 px-4 shadow-lg border border-gray-100 items-center gap-3 hover:-translate-y-1 transition-transform duration-200">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <GroupsOutlinedIcon className="!text-[22px]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Easy &amp; Fast</div>
                  <div className="text-[11px] text-gray-500">Get your account quickly</div>
                </div>
              </div>
            </div>

            {/* Mobile, Tablet & Medium Screens: Clean non-overlapping grid underneath Snoo Card */}
            <div className="w-full max-w-md sm:max-w-xl xl:hidden mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 px-1">
              <div className="bg-white rounded-2xl p-3 sm:p-3.5 px-4 shadow-xs border border-brand-100/90 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <BoltIcon className="!text-[20px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-gray-900 truncate">Verified Listings</div>
                  <div className="text-[11px] text-gray-500 truncate">High quality accounts</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3 sm:p-3.5 px-4 shadow-xs border border-brand-100/90 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <ShieldOutlinedIcon className="!text-[20px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-gray-900 truncate">Secure Payments</div>
                  <div className="text-[11px] text-gray-500 truncate">Escrow protected</div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3 sm:p-3.5 px-4 shadow-xs border border-brand-100/90 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 shrink-0">
                  <GroupsOutlinedIcon className="!text-[20px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-gray-900 truncate">Easy &amp; Fast</div>
                  <div className="text-[11px] text-gray-500 truncate">Get your account quickly</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
