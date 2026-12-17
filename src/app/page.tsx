
"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryTabs from "@/components/CategoryTabs";
import MarketplaceProtections from "@/components/MarketplaceProtections";
import TrustRibbon from "@/components/TrustRibbon";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import AccountCard from "@/components/AccountCard";
import PlatformIcon from "@/components/PlatformIcon";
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

type ActivePlatform = (typeof ACTIVE_PLATFORM_IDS)[number];

function isPlatformActive(id: string): id is ActivePlatform {
  return ACTIVE_PLATFORM_IDS.includes(id as ActivePlatform);
}

import InventoryFilters, {
  FilterState,
  AGE_OPTIONS,
  KARMA_TIERS,
  InventorySidebar,
  deliveryTimeMinutes,
} from "@/components/InventoryFilters";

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

  // Platform id as shown by the tabs ("x" maps to the "twitter" tab).
  const tabId = (acc: (typeof accounts)[number]) =>
    acc.platform === "x" ? "twitter" : acc.platform ?? "reddit";

  // Tab section heading labels (real platform names, no invented counts).
  const TAB_LABELS: Record<string, string> = {
    all: "Featured Accounts",
    reddit: "Reddit Accounts",
    instagram: "Instagram Accounts",
    facebook: "Facebook Accounts",
    twitter: "X Accounts",
    tiktok: "TikTok Accounts",
    youtube: "YouTube Premium",
    discord: "Discord Nitro",
    gamepass: "Game Pass",
    playstation: "PlayStation Plus",
    other: "More Accounts",
  };

  // Proper account cards for the selected platform tab — first 4 of that
  // platform (top by karma for Reddit, by followers for social platforms,
  // most sold for All). Same selectedPlatform as the marketplace below:
  // one source of truth, no duplicate platform state.
  const tabAccounts = useMemo(() => {
    const list =
      selectedPlatform === "all"
        ? [...accounts]
        : accounts.filter((acc) => tabId(acc) === selectedPlatform);
    if (selectedPlatform === "all") {
      list.sort((a, b) => (b.soldCount ?? 0) - (a.soldCount ?? 0));
    } else if (selectedPlatform === "reddit") {
      list.sort((a, b) => b.totalKarma - a.totalKarma);
    } else if (["instagram", "facebook", "tiktok", "twitter"].includes(selectedPlatform)) {
      list.sort((a, b) => (b.followers ?? 0) - (a.followers ?? 0));
    }
    return list.slice(0, 4);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accounts, selectedPlatform]);

  // Real listing count for the selected tab (shown under its heading).
  const tabTotal = useMemo(
    () =>
      selectedPlatform === "all"
        ? accounts.length
        : accounts.filter((acc) => tabId(acc) === selectedPlatform).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [accounts, selectedPlatform]
  );

  // Real starting price for the selected tab (e2epic "Starting From"
  // pattern), computed from the live catalog.
  const tabMinPrice = useMemo(() => {
    const list =
      selectedPlatform === "all"
        ? accounts
        : accounts.filter((acc) => tabId(acc) === selectedPlatform);
    return list.length > 0 ? Math.min(...list.map((acc) => acc.price)) : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accounts, selectedPlatform]);

  // Hero featured accounts — top Reddit account by karma, top Instagram
  // account by followers (real catalog data, as in the mockup hero cards).
  const heroReddit = useMemo(
    () =>
      [...accounts]
        .filter((acc) => (acc.platform ?? "reddit") === "reddit")
        .sort((a, b) => b.totalKarma - a.totalKarma)[0],
    [accounts]
  );
  const heroInstagram = useMemo(
    () =>
      [...accounts]
        .filter((acc) => (acc.platform ?? "reddit") === "instagram")
        .sort((a, b) => (b.followers ?? 0) - (a.followers ?? 0))[0],
    [accounts]
  );

  const filteredAccounts = useMemo(() => {
    let list = [...accounts];

    // Filter by selected platform (Account.platform "x" maps to the "twitter" tab).
    // "all" shows the whole catalog with no platform filter.
    if (selectedPlatform !== "all") {
      list = list.filter((acc) => tabId(acc) === selectedPlatform);
    }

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

    // Filter by Account Age bucket (exact range, e.g. 1–2 Months shows
    // only accounts in that age range, not everything older than 1 month)
    if (filterState.age !== "all") {
      const option = AGE_OPTIONS.find((a) => a.id === filterState.age);
      if (option) {
        list = list.filter(
          (acc) => acc.ageYears >= option.minYears && acc.ageYears < option.maxYears
        );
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

    // Filter by karma bucket (mockup ranges: Less than 1K / 1K–10K /
    // 10K–50K / More than 50K) — applied to total karma, Reddit only.
    if (filterState.karmaTier !== "all") {
      const tier = KARMA_TIERS.find((t) => t.id === filterState.karmaTier);
      if (tier) {
        list = list.filter(
          (acc) => acc.totalKarma >= tier.minKarma && acc.totalKarma <= tier.maxKarma
        );
      }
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
      case "delivery-desc":
        list.sort((a, b) => deliveryTimeMinutes(a) - deliveryTimeMinutes(b));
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

  const showComingSoon =
    selectedPlatform !== "all" && !isPlatformActive(selectedPlatform);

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
    <div className="min-h-screen flex flex-col bg-ivory overflow-x-clip">
      <Navbar onSearch={setSearchQuery} />

      <Hero
        onSearch={handleHeroSearch}
        onPopularSelect={handlePlatformSelect}
        activePlatform={selectedPlatform}
        featuredReddit={heroReddit}
        featuredInstagram={heroInstagram}
      />

      {/* Homepage section order, as in the mockup: Trust bar → Platform row →
          Browse Marketplace → How It Works → Become a Seller → Top Sellers →
          Why Choose → FAQ → Footer. */}
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 w-full space-y-10 flex-1">

        {/* Trust bar */}
        <TrustRibbon />

        {/* Platform icon-tile row */}
        <CategoryTabs
          selectedPlatform={selectedPlatform}
          onSelectPlatform={handlePlatformSelect}
        />

        {/* Platform account cards — proper cards for the selected tab,
            directly below the platform row. Driven by the same
            selectedPlatform as the marketplace below. */}
        {!showComingSoon && tabAccounts.length > 0 && (
          <section aria-labelledby="platform-tab-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <h2 id="platform-tab-heading" className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight flex items-center gap-2">
                  {selectedPlatform !== "all" && (
                    <PlatformIcon platform={selectedPlatform} size={24} className="shrink-0" />
                  )}
                  {TAB_LABELS[selectedPlatform] ?? "Featured Accounts"}
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                  {selectedPlatform === "all"
                    ? "Top picks from across the marketplace."
                    : `${tabTotal} ${TAB_LABELS[selectedPlatform] ?? "accounts"} available — top picks first.`}
                  {tabMinPrice != null ? ` From $${tabMinPrice.toFixed(2)}.` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => document.getElementById("all-accounts")?.scrollIntoView({ behavior: "smooth" })}
                className="shrink-0 min-h-[44px] px-4 sm:px-5 border border-brand-500 text-brand-500 hover:bg-brand-50 text-xs sm:text-sm font-bold rounded-full transition-colors flex items-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
              >
                <span>View all</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {tabAccounts.map((acc) => (
                <AccountCard key={acc.id} account={acc} />
              ))}
            </div>
          </section>
        )}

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
                    Check back soon or browse all accounts in the meantime.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedPlatform("reddit");
                      resetFilters();
                    }}
                    className="mt-6 min-h-[44px] px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-full text-sm font-bold transition-colors cursor-pointer shadow-xs"
                  >
                    Browse All Accounts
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

        {/* How It Works */}
        <HowItWorks />

        {/* Become a Seller */}
        <BecomeSeller />

        {/* Top Sellers */}
        <TopSellers accounts={accounts} />

        {/* Why Choose AccoMarket? */}
        <MarketplaceProtections />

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
      </main>

      <Footer />
    </div>
  );
}

