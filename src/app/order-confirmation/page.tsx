"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";

/**
 * Order confirmation — standalone page. It reads the order reference
 * and total from the URL (?order=…&total=…) when present and shows them;
 * without them it shows an honest generic state and invents no order.
 * NOTE: checkout still routes to /vault after payment — this page is
 * not wired into the checkout flow, by design for this batch.
 */
function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const totalRaw = searchParams.get("total");
  const total = totalRaw != null && totalRaw !== "" && !Number.isNaN(Number(totalRaw))
    ? Number(totalRaw)
    : null;
  const hasOrder = Boolean(orderId);

  return (
    <main className="flex-1 max-w-[680px] w-full mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <div className="bg-white rounded-3xl border border-beige shadow-xs p-6 sm:p-10 text-center">
        <span className="mx-auto w-20 h-20 rounded-full bg-success/10 border border-success/20 flex items-center justify-center">
          <CheckCircleIcon className="text-success !text-[48px]" aria-hidden="true" />
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight mt-6">
          Order Confirmed!
        </h1>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
          {hasOrder
            ? "Your payment was successful and your order has been placed."
            : "This is the order confirmation screen. Complete a checkout and your real order details will appear here."}
        </p>

        <dl className="mt-8 bg-ivory rounded-2xl border border-beige divide-y divide-beige text-left overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-xs font-semibold text-gray-500">Order ID</dt>
            <dd className="text-sm font-bold text-navy font-mono">
              {orderId ?? "—"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-xs font-semibold text-gray-500">Total Paid</dt>
            <dd className="text-sm font-bold text-navy">
              {total != null ? `$${total.toFixed(2)}` : "—"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-xs font-semibold text-gray-500">Status</dt>
            <dd>
              <span className="inline-flex px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                {hasOrder ? "Payment Successful" : "No order placed yet"}
              </span>
            </dd>
          </div>
        </dl>

        {!hasOrder && (
          <p className="text-xs text-gray-400 mt-4">
            No order reference was passed in the link, so no order is shown.
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Link
            href={hasOrder ? `/vault?orderId=${encodeURIComponent(orderId as string)}` : "/vault"}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-bold transition-colors"
          >
            <ReceiptLongOutlinedIcon className="!text-[18px]" aria-hidden="true" />
            View Order
          </Link>
          <Link
            href="/dashboard"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-beige bg-white text-navy text-sm font-bold hover:bg-ivory transition-colors"
          >
            <DashboardOutlinedIcon className="!text-[18px]" aria-hidden="true" />
            Go to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <Suspense fallback={<div className="flex-1 p-12 text-center text-gray-500">Loading order...</div>}>
        <ConfirmationContent />
      </Suspense>
      <Footer />
    </div>
  );
}
