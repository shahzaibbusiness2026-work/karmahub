"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AccountCard from "@/components/AccountCard";
import CardBanner from "@/components/CardBanner";
import { KARMA_ACCOUNTS } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import MessageOutlinedIcon from "@mui/icons-material/MessageOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import VerifiedIcon from "@mui/icons-material/Verified";

type TabId = "listings" | "reviews" | "about";

/**
 * Seller profile — every number is computed from data.ts listings for
 * this seller (listings count, summed soldCount, average sellerRating).
 * "Joined" is not shown: no join date exists in the listing data.
 * "Top Seller" is shown only when this seller ranks #1 by units sold.
 * There are no reviews in the data, so the Reviews tab is an honest
 * empty state, not invented feedback.
 */
export default function SellerPage() {
  const params = useParams();
  const nameParam = decodeURIComponent(String(params.name ?? ""));
  const { showToast } = useCart();
  const [tab, setTab] = useState<TabId>("listings");

  const listings = useMemo(
    () =>
      KARMA_ACCOUNTS.filter(
        (a) => a.sellerName && a.sellerName.toLowerCase() === nameParam.toLowerCase()
      ),
    [nameParam]
  );

  const sellerName = listings[0]?.sellerName ?? nameParam;

  const stats = useMemo(() => {
    const ratings = listings
      .map((a) => a.sellerRating)
      .filter((r): r is number => r != null);
    return {
      listings: listings.length,
      totalSold: listings.reduce((sum, a) => sum + (a.soldCount ?? 0), 0),
      avgRating:
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length
          : null,
      platforms: [...new Set(listings.map((a) => a.platform ?? "reddit"))],
    };
  }, [listings]);

  const isTopSeller = useMemo(() => {
    const bySeller = new Map<string, number>();
    for (const acc of KARMA_ACCOUNTS) {
      if (!acc.sellerName) continue;
      bySeller.set(acc.sellerName, (bySeller.get(acc.sellerName) ?? 0) + (acc.soldCount ?? 0));
    }
    const ranked = [...bySeller.entries()].sort((a, b) => b[1] - a[1]);
    return ranked.length > 0 && ranked[0][0].toLowerCase() === sellerName.toLowerCase();
  }, [sellerName]);

  if (listings.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-ivory">
        <Navbar />
        <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-16 text-center">
          <SearchOffIcon className="!text-[48px] text-gray-300 mb-4" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold text-navy">Seller not found</h1>
          <p className="text-sm text-gray-500 mt-2">
            There is no seller named “{nameParam}” on AccoMarket.
          </p>
          <Link
            href="/#all-accounts"
            className="inline-block mt-8 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold transition-colors"
          >
            Browse all listings
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const bannerTheme = listings[0].bannerTheme ?? "volcano";

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-1 w-full">
        {/* Banner + identity */}
        <div className="relative">
          <CardBanner theme={bannerTheme} variant="large" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" aria-hidden="true" />
          <div className="absolute bottom-0 inset-x-0">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-5 sm:pb-6 flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-navy text-white border-2 border-white flex items-center justify-center text-2xl sm:text-3xl font-extrabold shrink-0 shadow-lg">
                {sellerName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex flex-wrap items-center gap-2">
                  {sellerName}
                  {isTopSeller && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-500 text-white text-xs font-bold">
                      <VerifiedIcon className="!text-[14px]" aria-hidden="true" />
                      Top Seller
                    </span>
                  )}
                </h1>
                <p className="text-sm text-white/80 mt-0.5">
                  Verified seller on AccoMarket
                </p>
              </div>
              <div className="flex gap-2 sm:ml-auto">
                <button
                  type="button"
                  onClick={() =>
                    showToast("Seller messaging is not available in this demo", "info")
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <MessageOutlinedIcon className="!text-[18px]" aria-hidden="true" />
                  Message
                </button>
                <a
                  href="#listings"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-navy text-sm font-bold hover:bg-ivory transition-colors"
                >
                  <StorefrontOutlinedIcon className="!text-[18px]" aria-hidden="true" />
                  View Listings
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                label: "Seller Rating",
                value: stats.avgRating != null ? `★ ${stats.avgRating.toFixed(1)}` : "—",
                sub: "Average across listings",
              },
              {
                label: "Total Sales",
                value: stats.totalSold.toLocaleString(),
                sub: "Units sold across listings",
              },
              {
                label: "Positive Feedback",
                value: stats.avgRating != null ? `${Math.round((stats.avgRating / 5) * 100)}%` : "—",
                sub: "From average rating",
              },
              {
                label: "Active Listings",
                value: String(stats.listings),
                sub: "Live on AccoMarket",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-2xl border border-beige shadow-xs p-4 sm:p-5"
              >
                <p className="text-xs font-semibold text-gray-500">{s.label}</p>
                <p className="text-xl sm:text-2xl font-extrabold text-navy mt-1">{s.value}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div
            className="flex gap-1 sm:gap-2 border-b border-beige overflow-x-auto"
            role="tablist"
            aria-label="Seller sections"
          >
            {(
              [
                { id: "listings", label: "All Listings" },
                { id: "reviews", label: "Reviews" },
                { id: "about", label: "About" },
              ] as { id: TabId; label: string }[]
            ).map((t) => (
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

          {tab === "listings" && (
            <div id="listings" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {listings.map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          )}

          {tab === "reviews" && (
            <div className="bg-white rounded-2xl border border-beige p-8 sm:p-12 text-center">
              <p className="font-semibold text-navy">No reviews yet</p>
              <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
                Reviews from verified buyers will appear here once this seller
                completes orders through AccoMarket escrow.
              </p>
            </div>
          )}

          {tab === "about" && (
            <div className="bg-white rounded-2xl border border-beige p-6 sm:p-8 space-y-4 max-w-2xl">
              <h2 className="text-lg font-bold text-navy">About {sellerName}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {sellerName} sells {stats.listings} listing{stats.listings === 1 ? "" : "s"} on
                AccoMarket
                {stats.platforms.length > 0 && (
                  <>
                    {" "}
                    across {stats.platforms.length} platform
                    {stats.platforms.length === 1 ? "" : "s"}
                  </>
                )}
                , with {stats.totalSold.toLocaleString()} total units sold.
                {stats.avgRating != null && (
                  <> Buyers rate this seller {stats.avgRating.toFixed(1)} out of 5 on average.</>
                )}
              </p>
              <p className="text-xs text-gray-400">
                Seller history shown here comes only from live catalogue listings.
                Join date and review history are not recorded in the listing data.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
