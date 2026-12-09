import React from "react";
import Link from "next/link";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

const FOOTER_LINKS = [
  {
    heading: "Marketplace",
    links: [
      { label: "Featured Accounts", href: "/#featured-listings" },
      { label: "All Inventory", href: "/#all-accounts" },
      { label: "Escrow Checkout", href: "/checkout" },
      { label: "Digital Vault", href: "/vault" },
    ],
  },
  {
    heading: "Platforms",
    links: [
      { label: "Reddit Accounts", href: "/category/reddit" },
      { label: "Instagram Profiles", href: "/category/instagram" },
      { label: "X / Twitter Handles", href: "/category/x" },
      { label: "TikTok Channels", href: "/category/tiktok" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Escrow Checkout", href: "/checkout" },
      { label: "Digital Vault", href: "/vault" },
      { label: "Dispute Protection", href: "/" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of Service", href: "/" },
      { label: "Privacy Policy", href: "/" },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="bg-navy mt-12 sm:mt-16 pt-10 pb-8 sm:py-12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main grid — stacks to 2 columns on mobile, 6 on lg */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-10">

          {/* Brand Column — spans full width on the smallest breakpoint */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white" aria-hidden="true">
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
              <div className="text-xl font-black tracking-tight leading-none">
                <span className="text-white">Acco</span>
                <span className="text-brand-500">Market</span>
              </div>
            </Link>
            <p className="text-xs text-[#B8C4D0] leading-relaxed max-w-[240px]">
              The trusted digital marketplace for verified digital assets across Reddit, Instagram, Facebook, X, TikTok, YouTube, Discord, Game Pass and PlayStation.
              Protected by automated escrow.
            </p>

            {/* Escrow Trust Card */}
            <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 text-xs space-y-1.5 max-w-[260px]">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <VerifiedUserIcon className="!text-[16px]" aria-hidden="true" />
                <span>100% Escrow Guarantee</span>
              </div>
              <p className="text-[11px] text-[#B8C4D0] leading-relaxed">
                All assets held in cold quarantine until buyer inspection approval.
              </p>
            </div>
          </div>

          {/* Dynamic link columns */}
          {FOOTER_LINKS.map(({ heading, links }) => (
            <div key={heading} className="space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">{heading}</h3>
              <ul className="space-y-2 text-xs text-[#B8C4D0]">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none rounded"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A9BA8] gap-3">
          <div className="text-center sm:text-left">
            © 2026 AccoMarket. All rights reserved. Fast, secure, verified digital asset transfers.
          </div>
        </div>
      </div>
    </footer>
  );
}
