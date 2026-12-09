"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import SearchIcon from "@mui/icons-material/Search";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

type CategoryId =
  | "getting-started"
  | "buying"
  | "selling"
  | "orders-payments"
  | "account-security";

const CATEGORIES: { id: CategoryId; label: string; desc: string; icon: typeof RocketLaunchOutlinedIcon }[] = [
  { id: "getting-started", label: "Getting Started", desc: "First steps on AccoMarket", icon: RocketLaunchOutlinedIcon },
  { id: "buying", label: "Buying Guide", desc: "Find and buy accounts safely", icon: ShoppingBagOutlinedIcon },
  { id: "selling", label: "Selling Guide", desc: "List and sell your accounts", icon: StorefrontOutlinedIcon },
  { id: "orders-payments", label: "Orders & Payments", desc: "Checkout, escrow and refunds", icon: ReceiptLongOutlinedIcon },
  { id: "account-security", label: "Account & Security", desc: "Protecting your purchases", icon: ShieldOutlinedIcon },
];

const ARTICLES: { category: CategoryId; title: string; answer: string }[] = [
  {
    category: "getting-started",
    title: "How does AccoMarket work?",
    answer:
      "Browse verified listings, pay through escrow checkout, and receive the account credentials in your delivery vault. Your payment stays locked in escrow until you confirm receipt.",
  },
  {
    category: "getting-started",
    title: "What does the escrow protection cover?",
    answer:
      "Every order includes 15-day insurance and a 48-hour inspection window. If the credentials do not match the audited metrics, funds are refunded automatically.",
  },
  {
    category: "buying",
    title: "How do I buy an account?",
    answer:
      "Add a listing to your basket or use Buy Now on the listing page, enter your delivery email at checkout, and pay by card, PayPal or crypto. The vault unlocks once payment is confirmed.",
  },
  {
    category: "buying",
    title: "What do the karma and follower numbers mean?",
    answer:
      "Post and comment karma are shown for Reddit accounts only. Instagram, Facebook, TikTok and X listings show followers instead. Subscription listings show neither.",
  },
  {
    category: "selling",
    title: "How do I list an account for sale?",
    answer:
      "Sellers manage listings from the Admin Command Center, where new listings can be created with pricing, activity and vault details. Listings go live once verified.",
  },
  {
    category: "orders-payments",
    title: "Which payment methods are accepted?",
    answer:
      "Credit and debit cards, PayPal and crypto (USDT, USDC, BTC, ETH). PayPal processing is a demo placeholder until PayPal keys are added — see PAYMENT_SETUP.md.",
  },
  {
    category: "orders-payments",
    title: "Where do I find my order after paying?",
    answer:
      "After checkout you are taken to your delivery vault, where the credentials, backup codes and security checklist live. Your orders also appear on your dashboard.",
  },
  {
    category: "account-security",
    title: "What should I do right after receiving an account?",
    answer:
      "Follow the vault security checklist: test login in a private browser profile, change the account and email passwords, enable two-factor authentication, and revoke old third-party apps.",
  },
  {
    category: "account-security",
    title: "What if the credentials do not work?",
    answer:
      "Do not release escrow. Your 48-hour inspection window protects you — if the credentials do not match the audited metrics, funds are refunded automatically.",
  },
];

/**
 * Help Center — support copy describing the site's real features
 * (escrow, vault, inspection window, payment modes). Articles are
 * filtered by the search box and category cards; nothing here claims
 * order or account data that does not exist.
 */
export default function HelpPage() {
  const { showToast } = useCart();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (activeCategory !== "all" && a.category !== activeCategory) return false;
      if (!q) return true;
      return `${a.title} ${a.answer}`.toLowerCase().includes(q);
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-1 w-full">
        {/* Hero */}
        <div className="bg-navy">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 sm:py-14 text-center">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Help Center
            </h1>
            <p className="text-sm text-white/70 mt-2">
              Answers about buying, selling, escrow and keeping your accounts safe.
            </p>
            <div className="relative max-w-xl mx-auto mt-6">
              <label htmlFor="help-search" className="sr-only">
                Search help articles
              </label>
              <SearchIcon
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 !text-[20px] pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="help-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for help — try “escrow” or “refund”..."
                autoComplete="off"
                className="w-full h-12 pl-11 pr-4 text-sm bg-white border border-white/20 rounded-xl focus:outline-none focus:border-brand-500 text-gray-900"
              />
            </div>
          </div>
        </div>

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 sm:space-y-10">
          {/* Category cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {CATEGORIES.map(({ id, label, desc, icon: Icon }) => {
              const selected = activeCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveCategory(selected ? "all" : id)}
                  aria-pressed={selected}
                  className={`text-left bg-white rounded-2xl border p-4 sm:p-5 transition-colors cursor-pointer ${
                    selected
                      ? "border-brand-500 ring-2 ring-brand-500/20"
                      : "border-beige hover:border-brand-200"
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                      selected ? "bg-brand-500 text-white" : "bg-brand-50 text-brand-500"
                    }`}
                  >
                    <Icon className="!text-[20px]" aria-hidden="true" />
                  </span>
                  <span className="block text-sm font-bold text-navy">{label}</span>
                  <span className="block text-xs text-gray-500 mt-0.5">{desc}</span>
                </button>
              );
            })}
          </div>

          {/* Popular articles */}
          <section aria-label="Help articles">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold text-navy tracking-tight">
                {activeCategory === "all" ? "Popular Articles" : CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </h2>
              {activeCategory !== "all" && (
                <button
                  type="button"
                  onClick={() => setActiveCategory("all")}
                  className="text-xs font-bold text-brand-500 hover:underline cursor-pointer"
                >
                  Show all
                </button>
              )}
            </div>
            {visible.length === 0 ? (
              <div className="py-12 text-center bg-white rounded-2xl border border-beige mt-4">
                <SearchOffIcon className="!text-[40px] text-gray-300 mb-2" aria-hidden="true" />
                <p className="font-semibold text-navy">No articles match your search</p>
                <p className="text-sm text-gray-500 mt-1">
                  Try different words, or browse a category above.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-beige bg-white rounded-2xl border border-beige mt-4 overflow-hidden">
                {visible.map((article) => (
                  <li key={article.title} className="p-5 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-500">
                      {CATEGORIES.find((c) => c.id === article.category)?.label}
                    </p>
                    <h3 className="text-base font-bold text-navy mt-1">{article.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mt-1.5 max-w-3xl">
                      {article.answer}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Contact support */}
          <section className="bg-navy rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <span className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center shrink-0">
              <SupportAgentOutlinedIcon className="!text-[24px]" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-white">Need More Help?</h2>
              <p className="text-sm text-white/70 mt-1">
                Still stuck? Contact support and include your order ID if your
                question is about an order.
              </p>
            </div>
            <button
              type="button"
              onClick={() => showToast("Support contact is not available in this demo", "info")}
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
            >
              Contact Support
              <ArrowForwardIcon className="!text-[18px]" aria-hidden="true" />
            </button>
          </section>

          <p className="text-center text-xs text-gray-400">
            Prefer to browse first?{" "}
            <Link href="/#all-accounts" className="font-bold text-brand-500 hover:underline">
              View all listings
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
