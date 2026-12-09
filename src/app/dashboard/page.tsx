"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { OrderData } from "@/types";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import MessageOutlinedIcon from "@mui/icons-material/MessageOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

type EffectiveStatus = "locked" | "released" | "disputed";

/** Checkouts saved by the checkout page carry no status yet — escrow is
 * locked until the buyer confirms receipt, so they count as Processing. */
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
 * Buyer dashboard — every number comes from live app state: orders saved
 * in CartContext (including checkouts completed in this session) and the
 * current basket. There is no wishlist, messaging or account system in
 * the app yet, so those sections are honest empty states, not fake data.
 */
export default function DashboardPage() {
  const { orders, cart, cartCount, showToast } = useCart();

  const totalOrders = orders.length;
  const processing = orders.filter((o) => effectiveStatus(o) === "locked").length;
  const completed = orders.filter((o) => effectiveStatus(o) === "released").length;

  const sidebar = [
    { href: "/dashboard", label: "Dashboard", icon: DashboardOutlinedIcon, active: true },
    { href: "/dashboard#orders", label: "My Orders", icon: ReceiptLongOutlinedIcon, active: false },
    { href: "/dashboard#wishlist", label: "Wishlist", icon: FavoriteBorderOutlinedIcon, active: false },
    { href: "/dashboard#messages", label: "Messages", icon: MessageOutlinedIcon, active: false },
    { href: "/dashboard#settings", label: "Account Settings", icon: SettingsOutlinedIcon, active: false },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">My Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Your orders, basket and account — all in one place.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mt-6 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-beige shadow-xs p-3">
            <nav aria-label="Dashboard sections" className="flex lg:flex-col gap-1 overflow-x-auto">
              {sidebar.map(({ href, label, icon: Icon, active }) => (
                <a
                  key={label}
                  href={href}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${
                    active ? "bg-brand-50 text-brand-500" : "text-gray-600 hover:bg-ivory hover:text-navy"
                  }`}
                >
                  <Icon className="!text-[19px]" aria-hidden="true" />
                  {label}
                </a>
              ))}
              <button
                type="button"
                onClick={() =>
                  showToast("You are browsing in demo mode — there is no account to sign out of", "info")
                }
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap text-gray-600 hover:bg-ivory hover:text-navy transition-colors cursor-pointer"
              >
                <LogoutOutlinedIcon className="!text-[19px]" aria-hidden="true" />
                Logout
              </button>
            </nav>
          </aside>

          {/* Main column */}
          <div className="lg:col-span-9 space-y-5 sm:space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: "Total Orders", value: String(totalOrders), sub: "All time" },
                { label: "Processing", value: String(processing), sub: "In escrow" },
                { label: "Completed", value: String(completed), sub: "Escrow released" },
                { label: "In Basket", value: String(cartCount), sub: "Items waiting at checkout" },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl border border-beige shadow-xs p-4 sm:p-5">
                  <p className="text-xs font-semibold text-gray-500">{s.label}</p>
                  <p className="text-2xl font-extrabold text-navy mt-1">{s.value}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{s.sub}</p>
                </div>
              ))}
            </div>

            {/* Basket preview */}
            {cart.length > 0 && (
              <section className="bg-white rounded-2xl border border-beige shadow-xs p-5 sm:p-6" aria-label="Basket">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-bold text-navy flex items-center gap-2">
                    <ShoppingBagOutlinedIcon className="text-brand-500 !text-[20px]" aria-hidden="true" />
                    In your basket
                  </h2>
                  <Link
                    href="/checkout"
                    className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold transition-colors"
                  >
                    Go to Checkout
                  </Link>
                </div>
                <ul className="divide-y divide-beige mt-3">
                  {cart.map((item) => (
                    <li key={item.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                      <span className="font-semibold text-navy truncate">{item.title}</span>
                      <span className="text-gray-500 shrink-0">
                        ${item.price.toFixed(2)} × {item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Recent orders */}
            <section id="orders" className="bg-white rounded-2xl border border-beige shadow-xs p-5 sm:p-6 scroll-mt-24" aria-label="Recent orders">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-bold text-navy flex items-center gap-2">
                  <ReceiptLongOutlinedIcon className="text-brand-500 !text-[20px]" aria-hidden="true" />
                  Recent Orders
                </h2>
                <Link href="/checkout" className="text-xs font-bold text-brand-500 hover:underline">
                  New order →
                </Link>
              </div>
              {orders.length === 0 ? (
                <div className="py-12 text-center">
                  <ReceiptLongOutlinedIcon className="!text-[40px] text-gray-300 mb-2" aria-hidden="true" />
                  <p className="font-semibold text-navy">No orders yet</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Completed checkouts will appear here.
                  </p>
                  <Link
                    href="/#all-accounts"
                    className="inline-block mt-5 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold rounded-xl transition-colors"
                  >
                    Browse Accounts
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-beige mt-2">
                  {orders.map((order) => {
                    const status = effectiveStatus(order);
                    return (
                      <li key={order.orderId} className="py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-navy truncate">
                            {order.account?.title ?? "Account order"}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {order.orderId} ·{" "}
                            {order.timestamp
                              ? new Date(order.timestamp).toLocaleDateString("en-GB", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "Date not recorded"}
                            {order.paymentMethod ? ` · ${order.paymentMethod}` : ""}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center self-start sm:self-auto px-2.5 py-1 rounded-full border text-[11px] font-bold ${STATUS_STYLE[status]}`}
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
            </section>

            {/* Wishlist — no wishlist state exists in the app yet */}
            <section id="wishlist" className="bg-white rounded-2xl border border-beige shadow-xs p-5 sm:p-6 scroll-mt-24" aria-label="Wishlist">
              <h2 className="text-base font-bold text-navy flex items-center gap-2">
                <FavoriteBorderOutlinedIcon className="text-brand-500 !text-[20px]" aria-hidden="true" />
                Wishlist
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                No saved items yet. Wishlist saving is not available in this demo —
                use your basket to keep track of accounts you want to buy.
              </p>
            </section>

            {/* Messages — no messaging state exists in the app yet */}
            <section id="messages" className="bg-white rounded-2xl border border-beige shadow-xs p-5 sm:p-6 scroll-mt-24" aria-label="Messages">
              <h2 className="text-base font-bold text-navy flex items-center gap-2">
                <MessageOutlinedIcon className="text-brand-500 !text-[20px]" aria-hidden="true" />
                Messages
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                No messages yet. Seller messaging is not available in this demo.
              </p>
            </section>

            {/* Settings */}
            <section id="settings" className="bg-white rounded-2xl border border-beige shadow-xs p-5 sm:p-6 scroll-mt-24" aria-label="Account settings">
              <h2 className="text-base font-bold text-navy flex items-center gap-2">
                <SettingsOutlinedIcon className="text-brand-500 !text-[20px]" aria-hidden="true" />
                Account Settings
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                Sign-in is pre-configured for this demo — there is no account to
                manage yet. Orders are delivered to the email you enter at checkout.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-success font-semibold">
                <CheckCircleIcon className="!text-[16px]" aria-hidden="true" />
                Demo mode — authentication is pre-configured
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
