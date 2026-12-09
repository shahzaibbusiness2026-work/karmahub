"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AccountCard from "@/components/AccountCard";
import CardBanner from "@/components/CardBanner";
import { KARMA_ACCOUNTS, PLATFORM_CATEGORIES } from "@/lib/data";
import SearchIcon from "@mui/icons-material/Search";
import SearchOffIcon from "@mui/icons-material/SearchOff";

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

const PLATFORM_DESCRIPTIONS: Record<string, string> = {
  reddit: "High-karma Reddit accounts with verified history, audited by escrow before delivery.",
  instagram: "Instagram profiles with real followers and clean history, ready to transfer.",
  facebook: "Facebook profiles with established friends and activity, verified before sale.",
  tiktok: "TikTok channels with real followers and engagement, escrow-protected.",
  x: "X handles with real followers and clean standing, verified before transfer.",
  youtube: "YouTube Premium subscriptions, delivered through escrow.",
  discord: "Discord Nitro subscriptions, delivered through escrow.",
  gamepass: "Xbox Game Pass subscriptions, delivered through escrow.",
  playstation: "PlayStation Plus subscriptions, delivered through escrow.",
};

type TabId = "all" | "high-karma" | "aged" | "niche";

/**
 * Category page — one page per platform, built only from data.ts.
 * Stat pills are computed from the real listings (count, summed soldCount,
 * distinct sellers). The High Karma tab exists for Reddit only, per the
 * karma rule. "Niche" means specialist accounts: high-post or high-comment
 * focus in the listing data.
 */
export default function CategoryPage() {
  const params = useParams();
  const rawParam = String(params.platform ?? "").toLowerCase();
  // The category list calls X "twitter"; the listing data calls it "x".
  const platform = rawParam === "twitter" ? "x" : rawParam;
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabId>("all");

  const category = PLATFORM_CATEGORIES.find(
    (c) => c.id === platform || (platform === "x" && c.id === "twitter")
  );
  const label = PLATFORM_LABELS[platform];
  const isReddit = platform === "reddit";

  const accounts = useMemo(
    () => KARMA_ACCOUNTS.filter((a) => (a.platform ?? "reddit") === platform),
    [platform]
  );

  const stats = useMemo(() => {
    const totalSold = accounts.reduce((sum, a) => sum + (a.soldCount ?? 0), 0);
    const sellers = new Set(accounts.map((a) => a.sellerName).filter(Boolean)).size;
    return { listings: accounts.length, totalSold, sellers };
  }, [accounts]);

  const visible = useMemo(() => {
    let list = accounts;
    if (tab === "high-karma") {
      list = list.filter((a) => a.totalKarma >= 10000).sort((a, b) => b.totalKarma - a.totalKarma);
    } else if (tab === "aged") {
      list = list.filter((a) => a.ageYears >= 2).sort((a, b) => b.ageYears - a.ageYears);
    } else if (tab === "niche") {
      list = list.filter(
        (a) => a.types.includes("high-post") || a.types.includes("high-comment")
      );
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((a) =>
        [a.title, a.subtitle, a.subreddit ?? "", a.sellerName ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }
    return list;
  }, [accounts, tab, query]);

  const tabs: { id: TabId; label: string; show: boolean }[] = [
    { id: "all", label: "All Listings", show: true },
    { id: "high-karma", label: "High Karma", show: isReddit },
    { id: "aged", label: "Aged Accounts", show: true },
    { id: "niche", label: "Niche Accounts", show: true },
  ];

  if (!label || !category) {
    return (
      <div className="min-h-screen flex flex-col bg-ivory">
        <Navbar />
        <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-16 text-center">
          <SearchOffIcon className="!text-[48px] text-gray-300 mb-4" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold text-navy">Category not found</h1>
          <p className="text-sm text-gray-500 mt-2">
            There is no “{rawParam}” category on AccoMarket. Browse the categories below instead.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {PLATFORM_CATEGORIES.filter((c) => c.active).map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.id}`}
                className="px-4 py-2 rounded-full border border-beige bg-white text-sm font-bold text-navy hover:border-brand-500 hover:text-brand-500 transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <Link
            href="/"
            className="inline-block mt-8 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold transition-colors"
          >
            Back to Marketplace
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-1 w-full">
        {/* Banner header */}
        <div className="relative">
          <CardBanner theme={platform} variant="large" />
          <div className="absolute inset-0 bg-navy/60 flex items-end">
            <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-6 pb-6 sm:pb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-white/70">
                Category
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {label} Accounts
              </h1>
              <p className="text-sm text-white/80 mt-1 max-w-xl">
                {PLATFORM_DESCRIPTIONS[platform]}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1.5 rounded-full bg-white text-navy text-xs font-bold">
                  {stats.listings} Listings
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold border border-white/25">
                  {stats.totalSold.toLocaleString()} Positive Deals
                </span>
                <span className="px-3 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold border border-white/25">
                  {stats.sellers} Verified Sellers
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
          {/* Search within category */}
          <div className="relative max-w-md">
            <label htmlFor="category-search" className="sr-only">
              Search within {label}
            </label>
            <SearchIcon
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 !text-[18px] pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="category-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${label} accounts...`}
              autoComplete="off"
              className="w-full h-11 pl-9 pr-3 text-sm bg-white border border-beige rounded-xl focus:outline-none focus:border-brand-500 text-gray-900"
            />
          </div>

          {/* Tabs */}
          <div
            className="flex gap-1 sm:gap-2 border-b border-beige overflow-x-auto"
            role="tablist"
            aria-label="Listing filters"
          >
            {tabs
              .filter((t) => t.show)
              .map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-2.5 text-sm font-bold whitespace-nowrap border-b-2 -mb-px transition-colors cursor-pointer ${
                    tab === t.id
                      ? "border-brand-500 text-brand-500"
                      : "border-transparent text-gray-500 hover:text-navy"
                  }`}
                >
                  {t.label}
                </button>
              ))}
          </div>

          {/* Grid */}
          {visible.length === 0 ? (
            <div className="py-16 text-center">
              <SearchOffIcon className="!text-[48px] text-gray-300 mb-3" aria-hidden="true" />
              <p className="font-semibold text-navy">No listings match this filter</p>
              <p className="text-sm text-gray-500 mt-1">
                {query
                  ? `Nothing in ${label} matches “${query}”. Try a different search.`
                  : "There are no listings in this category yet — check back soon."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTab("all");
                }}
                className="mt-5 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
              >
                Show all {label} listings
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs text-gray-500">
                Showing {visible.length} of {accounts.length} {label} listing
                {accounts.length === 1 ? "" : "s"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {visible.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
