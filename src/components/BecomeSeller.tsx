
"use client";

import React from "react";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

/**
 * Become a Seller banner. Links to /admin for now — no sell flow exists,
 * so no new route is invented.
 */
export default function BecomeSeller() {
  return (
    <section
      aria-labelledby="become-seller-heading"
      className="bg-beige rounded-2xl border border-brand-500/10 px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
    >
      <div>
        <h2
          id="become-seller-heading"
          className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight"
        >
          Become a Seller on AccoMarket
        </h2>
        <p className="text-sm text-gray-600 mt-1.5 max-w-xl">
          List your accounts on AccoMarket and get paid through secure escrow.
        </p>
      </div>
      <Link
        href="/admin"
        className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[48px] px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold rounded-full shadow-xs transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
      >
        <span>Start Selling</span>
        <ArrowForwardIcon className="!text-[18px]" />
      </Link>
    </section>
  );
}

