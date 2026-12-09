"use client";

import React, { useMemo } from "react";
import { Account } from "@/types";

interface TopSellersProps {
  accounts: Account[];
}

interface SellerSummary {
  name: string;
  listings: number;
  avgRating: number | null;
  totalSold: number;
}

/**
 * Top Sellers row, derived entirely from real listing data: distinct
 * sellerName values with their average sellerRating and summed soldCount.
 * No seller names, ratings or sales numbers are invented here.
 */
export default function TopSellers({ accounts }: TopSellersProps) {
  const sellers = useMemo<SellerSummary[]>(() => {
    const bySeller = new Map<string, { ratings: number[]; sold: number; listings: number }>();
    for (const acc of accounts) {
      if (!acc.sellerName) continue;
      const entry = bySeller.get(acc.sellerName) ?? { ratings: [], sold: 0, listings: 0 };
      if (acc.sellerRating != null) entry.ratings.push(acc.sellerRating);
      entry.sold += acc.soldCount ?? 0;
      entry.listings += 1;
      bySeller.set(acc.sellerName, entry);
    }
    return [...bySeller.entries()]
      .map(([name, entry]) => ({
        name,
        listings: entry.listings,
        avgRating:
          entry.ratings.length > 0
            ? entry.ratings.reduce((sum, r) => sum + r, 0) / entry.ratings.length
            : null,
        totalSold: entry.sold,
      }))
      .sort((a, b) => b.totalSold - a.totalSold);
  }, [accounts]);

  if (sellers.length === 0) return null;

  return (
    <section aria-labelledby="top-sellers-heading" className="space-y-4">
      <div>
        <h2
          id="top-sellers-heading"
          className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight"
        >
          Top Sellers
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
          The most active sellers on AccoMarket, ranked by completed sales.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sellers.map((seller) => (
          <div
            key={seller.name}
            className="bg-white rounded-2xl border border-gray-200/80 shadow-xs p-5 flex items-center gap-4"
          >
            <div
              className="w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center text-lg font-extrabold shrink-0"
              aria-hidden="true"
            >
              {seller.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-navy truncate">{seller.name}</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {seller.avgRating != null ? (
                  <>
                    <span className="text-amber-500 font-bold">
                      ★ {seller.avgRating.toFixed(1)}
                    </span>{" "}
                    avg rating ·{" "}
                  </>
                ) : null}
                {seller.totalSold.toLocaleString()} sold
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                {seller.listings} listing{seller.listings === 1 ? "" : "s"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
