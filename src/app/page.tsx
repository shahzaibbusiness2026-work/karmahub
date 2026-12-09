"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryTabs from "@/components/CategoryTabs";
import StatsRibbon from "@/components/StatsRibbon";
import MarketplaceProtections from "@/components/MarketplaceProtections";
import TrustRibbon from "@/components/TrustRibbon";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import AccountCard from "@/components/AccountCard";
import BecomeSeller from "@/components/BecomeSeller";
import TopSellers from "@/components/TopSellers";
import FaqAccordion from "@/components/FaqAccordion";
import { useCart } from "@/context/CartContext";
import SearchOffIcon from "@mui/icons-material/SearchOff";

// Platform IDs that have real inventory — everything else shows a coming-soon state
const ACTIVE_PLATFORM_IDS = [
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

// Category ratings shown as marketplace benchmarks (G2G / Z2U category
// ratings, Dec 2026) — labelled as benchmarks, not AccoMarket's own sales.
const CATEGORY_RATINGS: Record<string, { rating: string; orders: string }> = {
  reddit: { rating: "4.7/5", orders: "9,484 orders" },
  instagram: { rating: "4.8/5", orders: "10,592 orders" },
  tiktok: { rating: "4.8/5", orders: "9,883 orders" },
  facebook: { rating: "4.8/5", orders: "10,717 orders" },
};
type ActivePlatform = (typeof ACTIVE_PLATFORM_IDS)[number];

function isPlatformActive(id: string): id is ActivePlatform {
  return ACTIVE_PLATFORM_IDS.includes(id as ActivePlatform);
}

import InventoryFilters, {
  FilterState,
  AGE_OPTIONS,
  InventorySidebar,
  PlatformCount,
} from "@/components/InventoryFilters";

// Sidebar platform labels (counts are derived from live inventory below).
const SIDEBAR_PLATFORMS: { id: string; label: string }[] = [
  { id: "reddit", label: "Reddit" },
  { id: "instagram", label: "Instagram" },
  { id: "facebook", label: "Facebook" },
  { id: "twitter", label: "X (Twitter)" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
  { id: "discord", label: "Discord" },
  { id: "gamepass", label: "Game Pass" },
  { id: "playstation", label: "PlayStation" },
];

// Escrow FAQ — the same questions and answers as before, now in an accordion.
const ESCROW_FAQ = [
  {
    question: "Is my payment protected?",
    answer:
      "Yes. Your payment is held in escrow until you confirm receipt of the account. If you do not confirm within 3 days and there is no dispute, receipt auto-confirms. Every order includes 15-day insurance and a 48-hour inspection window.",
  },
  {
    question: "How fast is delivery?",
    answer:
      "Most listings deliver instantly or within 15 minutes. Each listing shows its own delivery time — Instant, 15 mins, 1 hour or 8 hours — before you buy.",
  },
  {
    question: "What does Full Access mean?",
    answer:
      "Full Access means you receive the login, the registered email access and the ability to change the password and recovery details. Listings also state 2FA status and whether account info can be changed.",
  },
  {
    question: "What if the account does not match?",
    answer:
      "If the credentials do not match the audited metrics, open a dispute from your order page within the 48-hour inspection window and funds are refunded automatically.",
  },
];

export default function HomePage() {
  const { accounts } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("reddit");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [filterState, setFilterState] = useState<FilterState>({
    age: "all",
    postKarma: "all",
    commentKarma: "all",
    totalKarma: "all",
    karmaTier: "all",
    fullAccess: "all",
    sortBy: "default",
    tag: null,
  });

  // Sidebar platform counts, derived from live inventory.
  const platformCounts = useMemo<PlatformCount[]>(() => {
    return SIDEBAR_PLATFORMS.map(({ id, label }) => ({
      id,
      label,
      count: accounts.filter(
        (acc) => (acc.platform === "x" ? "twitter" : acc.platform ?? "reddit") === id
      ).length,
    }));
  }, [accounts]);

  const filteredAccounts = useMemo(() => {
    let list = [...accounts];

    // Filter by selected platform (Account.platform "x" maps to the "twitter" tab)
    const tabId = (acc: (typeof accounts)[number]) =>
      acc.platform === "x" ? "twitter" : acc.platform ?? "reddit";
    list = list.filter((acc) => tabId(acc) === selectedPlatform);

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (acc) =>
          acc.title.toLowerCase().includes(q) ||
          acc.subtitle.toLowerCase().includes(q) ||
          acc.id.toLowerCase().includes(q) ||
          (acc.subreddit && acc.subreddit.toLowerCase().includes(q)) ||
          (acc.description && acc.description.toLowerCase().includes(q)) ||
          acc.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Filter by Account Age (1m, 3m, 6m, 1y, 2y, 3y, 5y)
    if (filterState.age !== "all") {
      const option = AGE_OPTIONS.find((a) => a.id === filterState.age);
      if (option) {
        list = list.filter((acc) => acc.ageYears >= option.minYears);
      }
    }

    // Filter by Post Karma
    if (filterState.postKarma !== "all") {
      const minPostKarma = Number(filterState.postKarma) || 0;
      list = list.filter((acc) => acc.postKarma >= minPostKarma);
    }

    // Filter by Comment Karma
    if (filterState.commentKarma !== "all") {
      const minCommentKarma = Number(filterState.commentKarma) || 0;
      list = list.filter((acc) => acc.commentKarma >= minCommentKarma);
    }

    // Filter by Total Karma
    if (filterState.totalKarma !== "all") {
      const minTotalKarma = Number(filterState.totalKarma) || 0;
      list = list.filter((acc) => acc.totalKarma >= minTotalKarma);
    }

    // Filter by karma tier quick chip (50 / 100 / 500 / 1k / 5k / 10k)
    if (filterState.karmaTier !== "all") {
      const minKarma = Number(filterState.karmaTier) || 0;
      list = list.filter((acc) => acc.totalKarma >= minKarma);
    }

    // Filter by Full Access (listings without the flag count as full access)
    if (filterState.fullAccess === "yes") {
      list = list.filter((acc) => acc.fullAccess !== false);
    } else if (filterState.fullAccess === "no") {
      list = list.filter((acc) => acc.fullAccess === false);
    }

    // Filter by quick-filter tag
    if (filterState.tag) {
      list = list.filter((acc) => {
        switch (filterState.tag) {
          case "1+ Year":
            return acc.ageYears >= 1.0;
          case "10K+ Karma":
            // Karma is Reddit-only: the tag only filters the Reddit catalog.
            return selectedPlatform === "reddit" ? acc.totalKarma >= 10_000 : true;
          case "Verified Email":
            return (
              acc.emailStatus.includes("Transferable") ||
              acc.emailStatus.includes("Clean")
            );
          case "Active":
            return acc.tags.includes("Active") || acc.commentsCount > 1_000;
          case "Low Price":
            return acc.price <= 100;
          default:
            return true;
        }
      });
    }

    // Sort accounts
    switch (filterState.sortBy) {
      case "sold-desc":
        list.sort((a, b) => (b.soldCount ?? 0) - (a.soldCount ?? 0));
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "karma-desc":
        list.sort((a, b) => b.totalKarma - a.totalKarma);
        break;
      case "post-karma-desc":
        list.sort((a, b) => b.postKarma - a.postKarma);
        break;
      case "comment-karma-desc":
        list.sort((a, b) => b.commentKarma - a.commentKarma);
        break;
      case "age-desc":
        list.sort((a, b) => b.ageYears - a.ageYears);
        break;
      case "age-asc":
        list.sort((a, b) => a.ageYears - b.ageYears);
        break;
      default:
        // default order
        break;
    }

    return list;
  }, [accounts, searchQuery, filterState, selectedPlatform]);

  const handleTagToggle = (tag: string) => {
    setFilterState((prev) => ({
      ...prev,
      tag: prev.tag === tag ? null : tag,
    }));
    document.getElementById("all-accounts")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleHeroSearch = (query: string) => {
    setSearchQuery(query);
    document.getElementById("all-accounts")?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePlatformSelect = (id: string) => {
    setSelectedPlatform(id);
    // Karma is a Reddit-only metric: clear any karma filters, the karma tag
    // and any karma sort when leaving the Reddit catalog, so karma never
    // filters or sorts another platform's listings.
    if (id !== "reddit") {
      setFilterState((prev) => ({
        ...prev,
        postKarma: "all",
        commentKarma: "all",
        totalKarma: "all",
        karmaTier: "all",
        tag: prev.tag === "10K+ Karma" ? null : prev.tag,
        sortBy: ["karma-desc", "post-karma-desc", "comment-karma-desc"].includes(prev.sortBy)
          ? "default"
          : prev.sortBy,
      }));
    }
    // Scroll into the accounts section so the coming-soon state is visible
    if (!isPlatformActive(id)) {
      document.getElementById("all-accounts")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const showComingSoon = !isPlatformActive(selectedPlatform);

  const resetFilters = () => {
    setSearchQuery("");
    setFilterState({
      age: "all",
      postKarma: "all",
      commentKarma: "all",
      totalKarma: "all",
      karmaTier: "all",
      fullAccess: "all",
      sortBy: "default",
      tag: null,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar onSearch={setSearchQuery} />

      <Hero
        onSearch={handleHeroSearch}
        onTagSelect={handleTagToggle}
        activeTag={filterState.tag}
      />

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 w-full space-y-10 flex-1">

        {/* Platform Category Tabs */}
        <CategoryTabs
          selectedPlatform={selectedPlatform}
          onSelectPlatform={handlePlatformSelect}
        />

        {/* Platform-wide Statistics */}
        <StatsRibbon />

        {/* Marketplace Buyer Protections strip */}
        <MarketplaceProtections />

        {/* Full Filterable Inventory — Placed Prominently Front & Center */}
        <div id="featured-listings" className="scroll-mt-24" />
        <section id="all-accounts" className="space-y-6 scroll-mt-24" aria-labelledby="all-accounts-heading">
          <div>
            <h2 id="all-accounts-heading" className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">
              {showComingSoon
                ? `${selectedPlatform.charAt(0).toUpperCase() + selectedPlatform.slice(1)} Accounts`
                : "Browse Marketplace"}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              {showComingSoon
                ? "This platform catalog is coming soon — sign up to get notified."
                : "Discover public accounts across multiple platforms."}
            </p>
            {!showComingSoon && CATEGORY_RATINGS[selectedPlatform] && (
              <p className="text-xs text-gray-500 mt-1">
                ★ {CATEGORY_RATINGS[selectedPlatform].rating} ·{" "}
                {CATEGORY_RATINGS[selectedPlatform].orders} · marketplace benchmark
                (G2G / Z2U category ratings, Dec 2026)
              </p>
            )}
          </div>

          {/* Top bar: result count, sort, Grid/List toggle, active filters */}
          {!showComingSoon && (
            <InventoryFilters
              filters={filterState}
              onFilterChange={setFilterState}
              totalResults={filteredAccounts.length}
              totalInventoryCount={accounts.length}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              showKarmaFilters={selectedPlatform === "reddit"}
            />
          )}

          {/* Sidebar + results */}
          <div className="lg:flex lg:items-start lg:gap-6">
            {/* Filters sidebar (desktop) */}
            {!showComingSoon && (
              <div className="hidden lg:block w-[280px] shrink-0 lg:sticky lg:top-24">
                <InventorySidebar
                  filters={filterState}
                  onFilterChange={setFilterState}
                  showKarmaFilters={selectedPlatform === "reddit"}
                  platformCounts={platformCounts}
                  selectedPlatform={selectedPlatform}
                  onSelectPlatform={handlePlatformSelect}
                />
              </div>
            )}

            {/* Results column */}
            <div className="flex-1 min-w-0">
              {/* Coming Soon State */}
              {showComingSoon ? (
                <div className="py-20 text-center bg-white rounded-2xl border border-dashed border-gray-200">
                  <div className="text-5xl mb-4">🚀</div>
                  <h3 className="font-bold text-navy text-lg">Coming Soon</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                    We&apos;re onboarding verified{" "}
                    {selectedPlatform.charAt(0).toUpperCase() + selectedPlatform.slice(1)} sellers.
                    Check back soon or browse our Reddit catalog in the meantime.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedPlatform("reddit");
                      resetFilters();
                    }}
                    className="mt-6 min-h-[44px] px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-full text-sm font-bold transition-colors cursor-pointer shadow-xs"
                  >
                    Browse Reddit Accounts
                  </button>
                </div>
              ) : filteredAccounts.length === 0 ? (
                /* Empty search results */
                <div className="col-span-full py-16 text-center text-gray-500 bg-white rounded-2xl border border-dashed border-gray-200">
                  <SearchOffIcon className="!text-[48px] text-gray-300 mb-2" aria-hidden="true" />
                  <h3 className="font-bold text-navy text-base">No matching accounts found</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                    Try clearing your search or resetting the filters.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="mt-4 min-h-[44px] px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-full text-xs font-bold transition-colors cursor-pointer shadow-xs focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                /* Accounts grid / list */
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                      : "flex flex-col gap-4"
                  }
                >
                  {filteredAccounts.map((acc) => (
                    <AccountCard
                      key={acc.id}
                      account={acc}
                      isListView={viewMode === "list"}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Become a Seller */}
        <BecomeSeller />

        {/* Top Sellers */}
        <TopSellers accounts={accounts} />

        {/* Frequently Asked Questions */}
        <section aria-labelledby="faq-heading" className="space-y-4">
          <div>
            <h2 id="faq-heading" className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              How buying works — answers to common questions.
            </p>
          </div>
          <FaqAccordion items={ESCROW_FAQ} />
        </section>

        {/* Trust & Security Features */}
        <TrustRibbon />

        {/* How It Works */}
        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}
