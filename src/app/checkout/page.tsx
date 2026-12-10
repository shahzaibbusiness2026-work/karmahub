"use client";

import React, { Suspense, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { KARMA_ACCOUNTS } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import LockIcon from "@mui/icons-material/Lock";
import ShieldIcon from "@mui/icons-material/Shield";
import CheckIcon from "@mui/icons-material/Check";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const directId = searchParams.get("id");
  const directQty = parseInt(searchParams.get("qty") || "1", 10);
  const { cart, clearCart, saveOrder, showToast } = useCart();

  // Mode: Direct purchase of a specific account vs Cart checkout
  const isDirect = Boolean(directId);

  const directAccount = useMemo(() => {
    return KARMA_ACCOUNTS.find((a) => a.id === directId) || KARMA_ACCOUNTS[0];
  }, [directId]);

  // Karma is Reddit-only: other platforms show their own metric (followers)
  // and subscriptions show no metric at all.
  const metricDisplayFor = (acc: (typeof KARMA_ACCOUNTS)[number]) => {
    const platform = acc.platform ?? "reddit";
    if (platform === "reddit") return `${acc.totalKarmaDisplay} Karma`;
    if (["instagram", "facebook", "tiktok", "x"].includes(platform))
      return `${acc.followersDisplay ?? acc.totalKarmaDisplay} followers`;
    return "";
  };

  // If direct, use single account; if not direct and cart has items, use cart
  const checkoutItems = useMemo(() => {
    if (isDirect) {
      return [
        {
          id: directAccount.id,
          title: directAccount.title,
          price: directAccount.price,
          quantity: directQty,
          sku: directAccount.sku,
          ageDisplay: directAccount.ageDisplay,
          metricDisplay: metricDisplayFor(directAccount),
        },
      ];
    } else if (cart.length > 0) {
      return cart.map((item) => {
        const fullAcc = KARMA_ACCOUNTS.find((a) => a.id === item.id) || KARMA_ACCOUNTS[0];
        return {
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          sku: fullAcc.sku,
          ageDisplay: fullAcc.ageDisplay,
          metricDisplay: metricDisplayFor(fullAcc),
        };
      });
    } else {
      // Fallback
      return [
        {
          id: KARMA_ACCOUNTS[0].id,
          title: KARMA_ACCOUNTS[0].title,
          price: KARMA_ACCOUNTS[0].price,
          quantity: 1,
          sku: KARMA_ACCOUNTS[0].sku,
          ageDisplay: KARMA_ACCOUNTS[0].ageDisplay,
          metricDisplay: metricDisplayFor(KARMA_ACCOUNTS[0]),
        },
      ];
    }
  }, [isDirect, directAccount, directQty, cart]);

  const subtotal = checkoutItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const [paymentMode, setPaymentMode] = useState<"card" | "crypto" | "paypal">("card");
  const [email, setEmail] = useState("lead-buyer@accomarket.com");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderId = `AM-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const primaryAccount =
      KARMA_ACCOUNTS.find((a) => a.id === checkoutItems[0].id) || KARMA_ACCOUNTS[0];

    const orderData = {
      orderId,
      timestamp: new Date().toISOString(),
      account: primaryAccount,
      quantity: checkoutItems[0].quantity,
      subtotal,
      email,
      paymentMethod:
        paymentMode === "card"
          ? "Credit Card"
          : paymentMode === "crypto"
            ? "Crypto (USDT / USDC / BTC)"
            : "PayPal",
    };

    saveOrder(orderData);
    if (!isDirect) {
      clearCart();
    }
    showToast("Escrow secured! Unlocking your delivery vault...", "success");

    setTimeout(() => {
      router.push(`/vault?id=${primaryAccount.id}&orderId=${orderId}`);
    }, 700);
  };

  return (
    <main className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 w-full flex-1 space-y-6 sm:space-y-8">
      {/* 3-Step Escrow Stepper */}
      {/* Progress Stepper — horizontal scroll on xs so it never wraps awkwardly */}
      <div className="bg-white rounded-2xl px-4 py-3 sm:p-5 border border-beige shadow-xs max-w-2xl mx-auto overflow-x-auto">
        <div className="flex items-center justify-between min-w-[280px] gap-2">
          <div className="flex items-center gap-1.5 text-green-600 shrink-0">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-green-100 flex items-center justify-center font-bold text-xs">
              <CheckIcon className="!text-[14px] sm:!text-[16px]" />
            </div>
            <span className="text-[11px] sm:text-sm font-semibold whitespace-nowrap">1. Cart</span>
          </div>
          <div className="flex-1 h-0.5 bg-green-200 min-w-[20px]" />
          <div className="flex items-center gap-1.5 text-brand-500 shrink-0">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-brand-100 flex items-center justify-center font-bold text-xs">
              2
            </div>
            <span className="text-[11px] sm:text-sm font-bold whitespace-nowrap">2. Checkout</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-200 min-w-[20px]" />
          <div className="flex items-center gap-1.5 text-gray-400 shrink-0">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <span className="text-[11px] sm:text-sm font-medium whitespace-nowrap">3. Payment</span>
          </div>
        </div>
      </div>

      {/* 2-Column Split: Form (Left 7 cols) & Order Summary (Right 5 cols) */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
        {/* Left Column: Delivery Email & Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Delivery Email Input */}
          <div className="bg-white rounded-2xl p-6 border border-beige shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy flex items-center gap-2">
                <MailOutlineIcon className="text-brand-500 !text-[20px]" />
                Delivery Email Address
              </h2>
              <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                Instant Dispatch
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Credentials and recovery verification passkeys will be encrypted and sent to this email upon payment confirmation.
            </p>
            <div className="relative">
              <label htmlFor="delivery-email" className="sr-only">
                Delivery Email Address
              </label>
              <input
                id="delivery-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-4 pr-4 py-2.5 text-sm bg-ivory border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:border-brand-500 font-medium"
                placeholder="you@company.com"
                required
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="bg-white rounded-2xl p-6 border border-beige shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-navy flex items-center gap-2">
                <CreditCardIcon className="text-brand-500 !text-[20px]" />
                Select Payment Method
              </h2>
              <span className="text-xs text-gray-400">Zero Processing Surcharge</span>
            </div>

            {/* Escrow explainer — G2G / Z2U style buyer protection */}
            <div className="p-4 bg-green-50 rounded-xl border border-green-200 text-xs space-y-1">
              <span className="font-bold text-green-700 flex items-center gap-1.5">
                <ShieldIcon className="!text-[16px]" /> Escrow Protection — how it works
              </span>
              <p className="text-gray-600">
                Your payment is held in escrow until you confirm receipt of the account.
                If you do not confirm within 3 days and there is no dispute, receipt
                auto-confirms. Every order includes 15-day insurance and a 48-hour
                inspection window — if the credentials do not match the audited
                metrics, funds are refunded automatically.
              </p>
            </div>

            {/* Payment method radios — same three modes, same state */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="Payment method">
              {(
                [
                  { id: "card", label: "Credit / Debit Card", hint: "VISA \u2022 Mastercard", icon: CreditCardIcon },
                  { id: "crypto", label: "Crypto", hint: "USDT / USDC / BTC", icon: CurrencyBitcoinIcon },
                  { id: "paypal", label: "PayPal", hint: "PayPal balance", icon: AccountBalanceWalletIcon },
                ] as const
              ).map((opt) => {
                const Icon = opt.icon;
                const selected = paymentMode === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 cursor-pointer transition-colors ${
                      selected
                        ? "border-brand-500 bg-brand-50 text-navy"
                        : "border-beige bg-white text-gray-500 hover:border-brand-200 hover:text-navy"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-mode"
                      value={opt.id}
                      checked={selected}
                      onChange={() => setPaymentMode(opt.id)}
                      className="accent-brand-500 shrink-0"
                    />
                    <Icon className={`!text-[18px] shrink-0 ${selected ? "text-brand-500" : ""}`} />
                    <span className="min-w-0">
                      <span className="block text-xs font-bold leading-tight">{opt.label}</span>
                      <span className="block text-[11px] text-gray-400 leading-tight">{opt.hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Accepted payment methods — text labels only, matching the
                three methods offered above (no trademark logos). */}
            <p className="text-xs text-gray-500">
              <span className="font-bold text-navy">We accept: </span>
              Card · PayPal · Crypto
            </p>

            {/* Card Form */}
            {paymentMode === "card" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="cardholder-name" className="text-xs font-bold text-gray-700">
                    Cardholder Name
                  </label>
                  <input
                    id="cardholder-name"
                    type="text"
                    defaultValue="Alex Mercer"
                    required
                    className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="card-number" className="text-xs font-bold text-gray-700">
                    Card Number
                  </label>
                  <div className="relative">
                    <input
                      id="card-number"
                      type="text"
                      defaultValue="4242 •••• •••• 4242"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:border-brand-500 font-mono"
                    />
                    <LockIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 !text-[18px]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="expiry-date" className="text-xs font-bold text-gray-700">
                      Expiry (MM/YY)
                    </label>
                    <input
                      id="expiry-date"
                      type="text"
                      defaultValue="12/28"
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:border-brand-500 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cvc-number" className="text-xs font-bold text-gray-700">
                      CVC / CVV
                    </label>
                    <input
                      id="cvc-number"
                      type="password"
                      defaultValue="888"
                      maxLength={4}
                      required
                      className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:border-brand-500 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Crypto Form */}
            {paymentMode === "crypto" && (
              <div className="space-y-4">
                <div className="p-4 bg-brand-50 rounded-xl border border-brand-200 text-xs space-y-1">
                  <span className="font-bold text-brand-500 block">Automated Multi-Chain Escrow</span>
                  <p className="text-gray-600">
                    Send exact amount. The smart contract validates transaction confirmation within 60 seconds.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="crypto-network" className="text-xs font-bold text-gray-700">
                    Select Network
                  </label>
                  <select
                    id="crypto-network"
                    className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-gray-200 rounded-xl focus:outline-none focus:border-brand-500"
                  >
                    <option>USDT (Tether - TRC20 / ERC20)</option>
                    <option>USDC (USD Coin - Polygon / Arbitrum)</option>
                    <option>Bitcoin (BTC)</option>
                    <option>Ethereum (ETH)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-gray-700 block">Deposit Escrow Address</span>
                  <div className="p-3 bg-beige rounded-xl font-mono text-xs text-gray-800 break-all select-all flex items-center justify-between">
                    <span>0x889F6B093cE7A7A0C7311B938210984187ac1</span>
                  </div>
                </div>
              </div>
            )}

            {/* PayPal Form — placeholder UI: real PayPal processing needs
                NEXT_PUBLIC_PAYPAL_CLIENT_ID in Vercel. See PAYMENT_SETUP.md. */}
            {paymentMode === "paypal" && (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-xs space-y-1">
                  <span className="font-bold text-blue-700 block">Pay with PayPal</span>
                  <p className="text-gray-600">
                    You will be redirected to PayPal to approve the payment, then
                    returned here to unlock your delivery vault. Demo checkout: no
                    real payment is processed until PayPal keys are added — see
                    PAYMENT_SETUP.md.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="paypal-email" className="text-xs font-bold text-gray-700">
                    PayPal Email
                  </label>
                  <input
                    id="paypal-email"
                    type="email"
                    defaultValue={email}
                    className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:border-brand-500"
                    placeholder="you@paypal.com"
                  />
                </div>
              </div>
            )}

            {/* Terms */}
            <div className="pt-3 border-t border-beige">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-gray-600">
                <input
                  type="checkbox"
                  defaultChecked
                  required
                  className="mt-0.5 rounded text-brand-500 focus:ring-brand-500"
                />
                <span>
                  I agree to the AccoMarket Escrow Terms, 48-hour inspection quarantine, and automated delivery guidelines.
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-beige shadow-lg space-y-4 sm:space-y-5 lg:sticky lg:top-24">
            <h3 className="text-base font-bold text-navy border-b border-beige pb-3 flex items-center justify-between">
              <span>Order Summary</span>
              <span className="text-xs font-normal text-gray-400">
                {checkoutItems.length} {checkoutItems.length === 1 ? "Asset" : "Assets"}
              </span>
            </h3>

            {/* Items List */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {checkoutItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3.5 bg-ivory rounded-xl">
                  <div className="w-11 h-11 rounded-xl bg-brand-100 text-brand-500 flex items-center justify-center font-bold shrink-0">
                    <SmartToyIcon className="!text-[24px]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-navy truncate">{item.title}</h4>
                    <p className="text-xs text-gray-500">
                      {item.ageDisplay}
                      {item.metricDisplay ? ` • ${item.metricDisplay}` : ""}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-navy">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <span className="text-[10px] text-gray-400 block">Qty: {item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Line items */}
            <div className="space-y-2.5 text-xs pt-1">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-navy">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Processing Fee</span>
                <span className="font-semibold text-green-600">FREE ($0.00)</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Automated Verification & PGP Key</span>
                <span className="font-semibold text-green-600">Included</span>
              </div>
              <div className="pt-3 border-t border-beige flex justify-between items-baseline text-base">
                <span className="font-bold text-navy">Total Due</span>
                <span className="text-2xl font-black text-brand-500">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-xs transition-all hover:scale-[1.01] cursor-pointer disabled:opacity-50"
            >
              <ShieldIcon className="!text-[20px]" />
              <span>{isSubmitting ? "Processing payment..." : `Pay $${subtotal.toFixed(2)}`}</span>
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-gray-500">
              <LockIcon className="!text-[14px] text-gray-400" />
              Secure and encrypted payment
            </p>

            {/* Trust note */}
            <div className="p-3 bg-ivory rounded-xl space-y-1.5 text-[11px] text-gray-500">
              <div className="flex items-center gap-1.5 text-gray-700 font-medium">
                <VerifiedUserIcon className="text-green-600 !text-[15px]" />
                <span>100% Satisfaction Escrow Safe</span>
              </div>
              <p className="leading-tight">
                If credentials do not match audited metrics, funds are refunded automatically within your 48-hour inspection window.
              </p>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-beige">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none rounded-xl">
            <div className="text-xl sm:text-2xl font-black tracking-tight flex items-center">
              <span className="text-navy">Acco</span>
              <span className="text-brand-500">Market</span>
            </div>
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-green-700 bg-green-50 px-2.5 sm:px-3 py-1.5 rounded-full border border-green-200">
            <LockIcon className="!text-[15px] sm:!text-[16px] shrink-0" />
            <span className="hidden xs:inline sm:inline">256-Bit Escrow</span>
            <span className="inline sm:hidden">Secure</span>
            <span className="hidden sm:inline">Encrypted Checkout</span>
          </div>
        </div>
      </header>

      <Suspense fallback={<div className="p-12 text-center text-gray-500">Loading checkout session...</div>}>
        <CheckoutContent />
      </Suspense>

      <footer className="bg-ivory border-t border-gray-200/80 py-8 text-center text-xs text-gray-400 mt-16">
        © 2026 AccoMarket. Verified Digital Assets & Institutional Escrow Clearing.
      </footer>
    </div>
  );
}
