"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { OrderData } from "@/types";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";

type EffectiveStatus = "locked" | "released" | "disputed";

function effectiveStatus(order: OrderData): EffectiveStatus {
  return order.status ?? "locked";
}

const STATUS_STYLE: Record<EffectiveStatus, string> = {
  locked: "bg-amber-50 border-amber-200 text-amber-700",
  released: "bg-emerald-50 border-emerald-200 text-emerald-700",
  disputed: "bg-red-50 border-red-200 text-red-700",
};

const STATUS_LABEL: Record<EffectiveStatus, string> = {
  locked: "Processing",
  released: "Completed",
  disputed: "Disputed",
};

/**
 * Seller dashboard — all figures are computed from live app state:
 * listings + soldCount + sellerRating from data.ts (via CartContext
 * accounts), and orders from CartContext. "Sales value" is listings
 * price × units sold from the catalogue data — no earnings are invented.
 */
export default function SellerDashboardPage() {
  const { accounts, orders } = useCart();

  const stats = useMemo(() => {
    const ratings = accounts
      .map((a) => a.sellerRating)
      .filter((r): r is number => r != null);
    const avgRating =
      ratings.length > 0
        ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length
        : null;
    return {
      listings: accounts.length,
      totalSold: accounts.reduce((sum, a) => sum + (a.soldCount ?? 0), 0),
      salesValue: accounts.reduce(
        (sum, a) => sum + a.price * (a.soldCount ?? 0),
        0
      ),
      avgRating,
      positiveRate: avgRating != null ? Math.round((avgRating / 5) * 100) : null,
    };
  }, [accounts]);

  const salesByPlatform = useMemo(() => {
    const byPlatform = new Map<string, { listings: number; sold: number }>();
    for (const acc of accounts) {
      const key = acc.platform ?? "reddit";
      const entry = byPlatform.get(key) ?? { listings: 0, sold: 0 };
      entry.listings += 1;
      entry.sold += acc.soldCount ?? 0;
      byPlatform.set(key, entry);
    }
    const maxSold = Math.max(1, ...[...byPlatform.values()].map((v) => v.sold));
    return [...byPlatform.entries()]
      .map(([platform, v]) => ({ platform, ...v, width: (v.sold / maxSold) * 100 }))
      .sort((a, b) => b.sold - a.sold);
  }, [accounts]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Seller Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Your listings, sales and orders — computed from live catalogue data.
            </p>
          </div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold transition-colors self-start"
          >
            <StorefrontOutlinedIcon className="!text-[18px]" aria-hidden="true" />
            Manage Listings
          </Link>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
          {[
            {
              label: "Total Sales Value",
              value: `$${stats.salesValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
              sub: "Price × units sold, catalogue data",
            },
            {
              label: "Total Orders",
              value: String(orders.length),
              sub: "Orders in the system",
            },
            {
              label: "Active Listings",
              value: String(stats.listings),
              sub: `${stats.totalSold.toLocaleString()} units sold in total`,
            },
            {
              label: "Positive Rate",
              value: stats.positiveRate != null ? `${stats.positiveRate}%` : "—",
              sub:
                stats.avgRating != null
                  ? `★ ${stats.avgRating.toFixed(1)} average seller rating`
                  : "No ratings in listing data",
            },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-beige shadow-xs p-4 sm:p-5">
              <p className="text-xs font-semibold text-gray-500">{s.label}</p>
              <p className="text-xl sm:text-2xl font-extrabold text-navy mt-1 break-words">{s.value}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mt-5 sm:mt-6 items-start">
          {/* Sales overview — units sold per platform, from data.ts */}
          <section className="bg-white rounded-2xl border border-beige shadow-xs p-5 sm:p-6" aria-label="Sales overview">
            <h2 className="text-base font-bold text-navy flex items-center gap-2">
              <TrendingUpOutlinedIcon className="text-brand-500 !text-[20px]" aria-hidden="true" />
              Sales Overview
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Units sold per platform, from live listing data.
            </p>
            {salesByPlatform.length === 0 ? (
              <p className="text-sm text-gray-500 py-8 text-center">No sales recorded yet.</p>
            ) : (
              <ul className="space-y-4 mt-5">
                {salesByPlatform.map((row) => (
                  <li key={row.platform}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-navy capitalize">{row.platform}</span>
                      <span className="text-gray-500">
                        {row.sold.toLocaleString()} sold · {row.listings} listing
                        {row.listings === 1 ? "" : "s"}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-beige overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${Math.max(row.width, 2)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Recent orders */}
          <section className="bg-white rounded-2xl border border-beige shadow-xs p-5 sm:p-6" aria-label="Recent orders">
            <h2 className="text-base font-bold text-navy flex items-center gap-2">
              <ReceiptLongOutlinedIcon className="text-brand-500 !text-[20px]" aria-hidden="true" />
              Recent Orders
            </h2>
            {orders.length === 0 ? (
              <div className="py-10 text-center">
                <p className="font-semibold text-navy">No orders yet</p>
                <p className="text-sm text-gray-500 mt-1">
                  Orders placed through checkout will appear here.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-beige mt-2">
                {orders.slice(0, 6).map((order) => {
                  const status = effectiveStatus(order);
                  return (
                    <li key={order.orderId} className="py-3.5 flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-navy truncate">
                          {order.account?.title ?? "Account order"}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {order.orderId}
                          {order.timestamp
                            ? ` · ${new Date(order.timestamp).toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}`
                            : ""}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full border text-[11px] font-bold shrink-0 ${STATUS_STYLE[status]}`}
                      >
                        {STATUS_LABEL[status]}
                      </span>
                      <span className="text-sm font-extrabold text-navy shrink-0">
                        ${order.subtotal.toFixed(2)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="text-xs text-gray-400 mt-4 flex items-center gap-1.5">
              <StarBorderRoundedIcon className="!text-[15px]" aria-hidden="true" />
              Ratings and sales figures come from the live catalogue — nothing here is
              typed in by hand.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
