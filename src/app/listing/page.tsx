"use client";

import React, { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CardBanner from "@/components/CardBanner";
import { KARMA_ACCOUNTS } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ShareIcon from "@mui/icons-material/Share";
import PolicyIcon from "@mui/icons-material/Policy";
import VerifiedIcon from "@mui/icons-material/Verified";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LockIcon from "@mui/icons-material/Lock";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ShieldIcon from "@mui/icons-material/Shield";
import KeyIcon from "@mui/icons-material/Key";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import HomeIcon from "@mui/icons-material/Home";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

type DetailTab = "description" | "details" | "reviews" | "seller";

const DETAIL_TABS: { id: DetailTab; label: string }[] = [
  { id: "description", label: "Description" },
  { id: "details", label: "Details" },
  { id: "reviews", label: "Reviews" },
  { id: "seller", label: "Seller Info" },
];

function ListingDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "RDT-A492";
  const { addToCart, openProofModal, showToast, accounts } = useCart();

  const account = useMemo(() => {
    return (
      accounts.find((a) => a.id === id) ||
      KARMA_ACCOUNTS.find((a) => a.id === id) ||
      accounts[0] ||
      KARMA_ACCOUNTS[0]
    );
  }, [id, accounts]);

  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<DetailTab>("description");
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Karma is a Reddit-only metric: other platforms show their own metric.
  const platformId = account.platform ?? "reddit";
  const isReddit = platformId === "reddit";
  const isFollowersAccount = ["instagram", "facebook", "tiktok", "x"].includes(platformId);
  const platformLabel =
    (
      {
        reddit: "Reddit",
        instagram: "Instagram",
        facebook: "Facebook",
        tiktok: "TikTok",
        x: "X",
        youtube: "YouTube",
        discord: "Discord",
        gamepass: "Game Pass",
        playstation: "PlayStation Plus",
      } as Record<string, string>
    )[platformId] ?? "Reddit";

  // Gallery: the account's own banner plus the platform banner (when different).
  const galleryThemes = useMemo(() => {
    // string[] (not the inferred BannerTheme[]): any PlatformId — including
    // "steam" / "other" — must be addable as a gallery theme, otherwise
    // themes.push(platformId) fails the build with a type error.
    const themes: string[] = [account.bannerTheme ?? "volcano"];
    if (platformId && !themes.includes(platformId)) themes.push(platformId);
    return themes;
  }, [account.bannerTheme, platformId]);
  const [selectedBanner, setSelectedBanner] = useState<string | null>(null);
  // Fall back to the account's own banner when the selection belongs to a
  // previously viewed listing.
  const activeBanner =
    selectedBanner && galleryThemes.includes(selectedBanner)
      ? selectedBanner
      : galleryThemes[0];

  // Seller totals across this seller's listings — derived from live inventory.
  const sellerTotals = useMemo(() => {
    if (!account.sellerName) return null;
    const listings = accounts.filter((a) => a.sellerName === account.sellerName);
    return {
      listings: listings.length,
      totalSold: listings.reduce((sum, a) => sum + (a.soldCount ?? 0), 0),
    };
  }, [accounts, account.sellerName]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast("Listing URL copied to clipboard!", "success");
    }
  };

  const handleWishlist = () => {
    setIsWishlisted((prev) => {
      showToast(
        prev ? "Removed from your wishlist." : "Added to your wishlist.",
        "success"
      );
      return !prev;
    });
  };

  // Rating stars from the seller rating on this listing (no invented reviews).
  const ratingStars =
    account.sellerRating != null
      ? "★".repeat(Math.round(account.sellerRating)) +
        "☆".repeat(5 - Math.round(account.sellerRating))
      : null;

  // Verification checklist — only claims the account's own data supports.
  // Full Access: listings without the flag count as full access (same rule as
  // the catalog filter). 48-hour inspection is a marketplace policy, stated
  // as such. No "well-established" or review-count claims are made.
  const checklistItems: { title: string; text: string }[] = [
    {
      title: "Clean Shadowban Audit",
      text: isReddit
        ? `Shadowban audit: ${account.shadowbanAudit}.`
        : "No strikes or penalties on this account.",
    },
    {
      title: "Verified Recovery Email",
      text: `Email status: ${account.emailStatus}.`,
    },
    ...(account.fullAccess !== false
      ? [
          {
            title: "Full Access Included",
            text: "Login, registered email access and password / recovery changes included.",
          },
        ]
      : []),
    ...(account.twoFA != null
      ? [
          {
            title: "Two-Factor Authentication",
            text: account.twoFA ? "Enabled on this account." : "Not enabled on this account.",
          },
        ]
      : []),
    {
      title: "48-Hour Inspection Guarantee",
      text: "Marketplace policy: funds are protected in escrow until you approve.",
    },
  ];

  // "What's included" — built ONLY from this account's own fields
  // (AccsZone pattern: each listing states exactly what you get).
  // Marketplace-wide protections are labelled as policy, not per-listing data.
  const includedItems: { title: string; text: string }[] = [
    {
      title: "Login Credentials",
      text: "Username and password revealed in your encrypted Vault after payment.",
    },
    {
      title: "Registered Email Access",
      text: `Email status: ${account.emailStatus}.`,
    },
    ...(account.fullAccess !== false
      ? [
          {
            title: "Full Access",
            text: "Change the password and recovery details after handover.",
          },
        ]
      : []),
    ...(account.twoFA != null
      ? [
          {
            title: "Two-Factor Authentication",
            text: account.twoFA
              ? "Enabled on this account."
              : "Not enabled on this account.",
          },
        ]
      : []),
    ...(account.deliveryTime
      ? [
          {
            title: "Delivery",
            text:
              account.deliveryTime === "Instant"
                ? "Instant delivery after payment."
                : `Delivered within ${account.deliveryTime} after payment.`,
          },
        ]
      : []),
    {
      title: "48-Hour Inspection Window",
      text: "Marketplace policy: verify the account before funds release.",
    },
    {
      title: "15-Day Insurance",
      text: "Marketplace policy: every order includes 15-day insurance.",
    },
  ];

  const detailRows: { label: string; value: string }[] = [
    { label: "Platform", value: platformLabel },
    { label: "Account Age", value: account.ageDisplay },
    { label: "Registered", value: account.registrationDate },
    { label: "SKU", value: account.sku },
    { label: "Email Status", value: account.emailStatus },
    { label: "Delivery", value: account.deliveryTime ?? "Instant" },
    { label: "Stock", value: account.stock.toLocaleString() },
    ...(account.soldCount != null
      ? [{ label: "Sold", value: account.soldCount.toLocaleString() }]
      : []),
    { label: "Full Access", value: account.fullAccess !== false ? "Yes" : "No" },
    ...(account.twoFA != null
      ? [{ label: "Two-Factor Authentication", value: account.twoFA ? "Enabled" : "Not enabled" }]
      : []),
    ...(account.country ? [{ label: "Country", value: account.country }] : []),
    { label: "Listing ID", value: account.id },
  ];

  return (
    <main className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-6">

      {/* Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
        <nav className="flex items-center gap-1.5">
          <Link href="/" className="hover:text-brand-500 flex items-center gap-1">
            <HomeIcon className="!text-[16px]" />
            Marketplace
          </Link>
          <ChevronRightIcon className="!text-[14px]" />
          <Link href="/#all-accounts" className="hover:text-brand-500">
            {platformLabel} Accounts
          </Link>
          <ChevronRightIcon className="!text-[14px]" />
          <span className="font-semibold text-navy">{account.id}</span>
        </nav>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 text-green-700 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            Escrow Audited Profile
          </span>
          <span className="font-mono text-gray-400 truncate max-w-[110px] sm:max-w-none">{account.hash}</span>
        </div>
      </div>

      {/* Account Title Banner Card */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center text-brand-500 shrink-0 shadow-2xs">
            <SmartToyIcon className="!text-[32px]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  account.badgeType === "best-value"
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "bg-green-50 text-green-700 border border-green-200/60"
                }`}
              >
                {account.badgeType === "best-value" ? "🛡️ Best Value" : "✓ Verified"}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success text-white text-xs font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                Available
              </span>
              {ratingStars && account.sellerRating != null && (
                <span className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                  <span className="text-amber-500" aria-hidden="true">{ratingStars}</span>
                  {account.sellerRating.toFixed(1)} seller rating
                </span>
              )}
              <span className="text-xs font-mono text-gray-400">{account.sku}</span>
              <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Instant Handover Ready
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              {account.title}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{account.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={handleShare}
            className="px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShareIcon className="!text-[16px]" />
            Share
          </button>
          <button
            onClick={() => openProofModal(account.id)}
            className="px-3.5 py-2 rounded-xl bg-brand-50 text-brand-500 border border-brand-100 hover:bg-brand-100 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PolicyIcon className="!text-[16px]" />
            Proof Audit
          </button>
        </div>
      </div>

      {/* Banner gallery — large banner with thumbnails below */}
      <div className="space-y-3">
        <CardBanner
          key={activeBanner}
          theme={activeBanner}
          variant="large"
          className="group"
        />
        <div className="flex items-center gap-3">
          {galleryThemes.map((theme) => {
            const isSelected = theme === activeBanner;
            return (
              <button
                key={theme}
                type="button"
                onClick={() => setSelectedBanner(theme)}
                aria-label={`Show ${theme} banner`}
                aria-pressed={isSelected}
                className={`w-24 sm:w-28 shrink-0 rounded-xl overflow-hidden transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${
                  isSelected ? "ring-2 ring-brand-500" : "opacity-70 hover:opacity-100"
                }`}
              >
                <CardBanner theme={theme} variant="thumb" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid (Left Analytics 8 cols / Right Buy Box 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">

          {/* 4 Key Metrics Cards — karma is Reddit-only */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {isReddit ? (
              <>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Total Karma</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.totalKarmaDisplay}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">Combined Activity</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Account Age</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.ageDisplay}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">{account.registrationDate}</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Submissions (Posts)</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.postsCount.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">
                    {account.postKarma.toLocaleString()} Post Karma
                  </span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Comments</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.commentsCount.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">
                    {account.commentKarma.toLocaleString()} Comment Karma
                  </span>
                </div>
              </>
            ) : isFollowersAccount ? (
              <>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Followers</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.followersDisplay ?? "—"}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">Total followers</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Account Age</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.ageDisplay}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">{account.registrationDate}</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Posts</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.postsCount.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">Total posts</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Comments</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.commentsCount.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">Total comments</span>
                </div>
              </>
            ) : (
              <>
                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Account Age</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.ageDisplay}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">{account.registrationDate}</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Stock</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.stock.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">Available now</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Delivery</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {account.deliveryTime ?? "Instant"}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">Estimated delivery time</span>
                </div>

                <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-xs">
                  <span className="text-xs text-gray-500 block mb-1">Sold</span>
                  <span className="text-xl sm:text-2xl font-bold text-navy">
                    {(account.soldCount ?? 0).toLocaleString()}
                  </span>
                  <span className="text-[11px] text-gray-400 block mt-1">Completed orders</span>
                </div>
              </>
            )}
          </div>

          {/* Verification Checklist — only data-backed claims */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-navy flex items-center gap-2">
              <VerifiedIcon className="text-green-600 !text-[20px]" />
              Escrow Verification Check
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {checklistItems.map((item) => (
                <div key={item.title} className="p-3 bg-gray-50 rounded-xl flex items-center gap-3">
                  <CheckCircleIcon className="text-green-600 !text-[18px]" />
                  <div>
                    <strong className="text-navy block">{item.title}</strong>
                    <span className="text-gray-500">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What's included — only what this listing's own data supports */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-navy flex items-center gap-2">
              <CheckCircleIcon className="text-green-600 !text-[20px]" />
              What&apos;s Included
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs list-none m-0 p-0">
              {includedItems.map((item) => (
                <li
                  key={item.title}
                  className="p-3 bg-gray-50 rounded-xl flex items-center gap-3"
                >
                  <CheckCircleIcon className="text-green-600 !text-[18px]" />
                  <div>
                    <strong className="text-navy block">{item.title}</strong>
                    <span className="text-gray-500">{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Detail tabs: Description / Details / Reviews / Seller Info */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
            <div
              role="tablist"
              aria-label="Listing details"
              className="flex flex-wrap items-center gap-1 border-b border-gray-100 pb-3"
            >
              {DETAIL_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${
                      isActive
                        ? "bg-navy text-white"
                        : "text-gray-600 hover:bg-ivory hover:text-navy"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === "description" && (
              <div role="tabpanel" className="space-y-2">
                <h3 className="text-base font-bold text-navy">About This Account</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {account.description ??
                    "Verified account with a clean history. Perfect for marketing, promotion or business use."}
                </p>
              </div>
            )}

            {activeTab === "details" && (
              <div role="tabpanel" className="space-y-2">
                <h3 className="text-base font-bold text-navy">Listing Details</h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  {detailRows.map((row) => (
                    <div key={row.label} className="flex items-start justify-between gap-3 border-b border-gray-50 pb-2">
                      <dt className="text-gray-500">{row.label}</dt>
                      <dd className="font-semibold text-navy text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === "reviews" && (
              <div role="tabpanel" className="space-y-2">
                <h3 className="text-base font-bold text-navy">Reviews</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  No buyer reviews have been left for this listing yet.
                </p>
                {account.sellerRating != null && (
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Seller rating on this listing:{" "}
                    <span className="text-amber-500 font-bold" aria-hidden="true">{ratingStars}</span>{" "}
                    <strong className="text-navy">{account.sellerRating.toFixed(1)}</strong>
                  </p>
                )}
              </div>
            )}

            {activeTab === "seller" && (
              <div role="tabpanel" className="space-y-3">
                <h3 className="text-base font-bold text-navy">Seller Info</h3>
                {account.sellerName && sellerTotals ? (
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center text-lg font-extrabold shrink-0"
                      aria-hidden="true"
                    >
                      {account.sellerName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy">{account.sellerName}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {account.sellerRating != null && (
                          <>
                            <span className="text-amber-500 font-bold">
                              ★ {account.sellerRating.toFixed(1)}
                            </span>{" "}
                            seller rating ·{" "}
                          </>
                        )}
                        {sellerTotals.totalSold.toLocaleString()} sold ·{" "}
                        {sellerTotals.listings} listing{sellerTotals.listings === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600 leading-relaxed">
                    No seller information is listed for this account.
                  </p>
                )}
              </div>
            )}
          </div>

{isReddit && (
            <>
          {/* Historical Karma Growth Trajectory Chart */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-navy">Historical Karma Growth</h3>
              <span className="text-xs text-gray-400">Audited Ledger History</span>
            </div>
            <div className="h-40 flex items-end gap-3 pt-6 px-2 border-b border-gray-100">
              {account.trajectory.map((t) => (
                <div
                  key={t.year}
                  className="flex-1 bg-brand-500/80 hover:bg-brand-500 rounded-t-lg transition-all cursor-pointer relative group flex flex-col items-center justify-end"
                  style={{ height: t.height }}
                >
                  <span className="absolute -top-6 text-[10px] font-bold text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity bg-white px-1.5 py-0.5 rounded shadow-xs border border-gray-200">
                    {t.val}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-400 px-2">
              {account.trajectory.map((t) => (
                <span key={t.year}>{t.year}</span>
              ))}
            </div>
          </div>
            </>
          )}

{isReddit && (
            <>
          {/* Subreddit Breakdown */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-navy">Karma Distribution by Subreddit</h3>
            <div className="space-y-3">
              {account.communities.map((c) => (
                <div key={c.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-navy">{c.name}</span>
                    <span className="text-gray-500">
                      {c.karma.toLocaleString()} karma ({c.percent})
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-brand-500 h-2 rounded-full" style={{ width: c.percent }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
            </>
          )}

        </div>

        {/* Right Column: Escrow Purchase Box (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-100 shadow-lg space-y-4 sm:space-y-5 lg:sticky lg:top-24">

            <div className="border-b border-gray-100 pb-4">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
                Acquisition Price
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-bold text-success">
                  ${(account.price * qty).toFixed(2)}
                </span>
                <span className="text-xs text-gray-500">USD</span>
              </div>
              <p className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
                <VerifiedIcon className="!text-[15px]" />
                0% Buyer Escrow Fee • Instant Delivery
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700">Select Quantity</label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    className="px-3.5 py-2 hover:bg-gray-100 text-gray-600 font-bold text-base transition-colors cursor-pointer disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-bold text-sm text-navy min-w-[36px] text-center">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => Math.min(account.stock, q + 1))}
                    disabled={qty >= account.stock}
                    className="px-3.5 py-2 hover:bg-gray-100 text-gray-600 font-bold text-base transition-colors cursor-pointer disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-gray-400">{account.stock} available</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <Link
                href={`/checkout?id=${account.id}&qty=${qty}`}
                className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-full text-sm flex items-center justify-center gap-2 shadow-xs transition-all hover:scale-[1.01]"
              >
                <LockIcon className="!text-[20px]" />
                <span>Buy Now</span>
              </Link>
              <button
                onClick={() => addToCart(account.id, qty)}
                className="w-full py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold rounded-full text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <AddShoppingCartIcon className="!text-[18px]" />
                <span>Add to Basket</span>
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                aria-pressed={isWishlisted}
                className={`w-full py-3 border rounded-full text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer font-semibold ${
                  isWishlisted
                    ? "border-brand-500 bg-brand-50 text-brand-500"
                    : "border-gray-200 hover:bg-gray-50 text-gray-700"
                }`}
              >
                {isWishlisted ? (
                  <FavoriteIcon className="!text-[18px] text-red-500" />
                ) : (
                  <FavoriteBorderIcon className="!text-[18px]" />
                )}
                <span>{isWishlisted ? "Saved to Wishlist" : "Add to Wishlist"}</span>
              </button>
            </div>

            {/* Safeguards */}
            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <ShieldIcon className="text-green-600 !text-[16px]" />
                <span>Payment held in escrow until verification</span>
              </div>
              <div className="flex items-center gap-2">
                <KeyIcon className="text-green-600 !text-[16px]" />
                <span>Credentials revealed immediately in your Vault</span>
              </div>
              <div className="flex items-center gap-2">
                <SupportAgentIcon className="text-green-600 !text-[16px]" />
                <span>24/7 dedicated dispute mediation</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </main>
  );
}

function ListingPageSkeleton() {
  return (
    <main className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
      <div className="animate-pulse space-y-6">
        {/* Breadcrumb skeleton */}
        <div className="h-4 bg-gray-100 rounded-full w-64" />
        {/* Title card skeleton */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 h-28" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="bg-gray-100 rounded-xl h-24" />
              ))}
            </div>
            <div className="bg-gray-100 rounded-2xl h-48" />
            <div className="bg-gray-100 rounded-2xl h-56" />
          </div>
          <div className="lg:col-span-4">
            <div className="bg-gray-100 rounded-2xl h-80" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ListingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <Suspense fallback={<ListingPageSkeleton />}>
        <ListingDetailContent />
      </Suspense>
      <Footer />
    </div>
  );
}
