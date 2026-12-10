"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

/**
 * Sign-in page (mockup split layout). Behaviour mirrors the Navbar
 * Sign In button exactly: authentication is pre-configured for this
 * demo, so every sign-in action shows that toast — no real OAuth or
 * password sign-in is claimed, and no credentials are sent anywhere.
 */
export default function SignInPage() {
  const { showToast } = useCart();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  const demoSignIn = () => showToast("Authentication is pre-configured for this demo", "info");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    demoSignIn();
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      {/* Minimal header — same wordmark as the checkout page */}
      <header className="bg-white border-b border-beige">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Link href="/" className="text-xl sm:text-2xl font-black tracking-tight">
            <span className="text-navy">Acco</span>
            <span className="text-brand-500">Market</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2">
        {/* Left banner — existing original banner asset, no stock photo */}
        <div className="relative hidden lg:block overflow-hidden">
          <Image
            src="/banners/reddit.jpg"
            alt="Trade digital assets with confidence — AccoMarket banner"
            fill
            sizes="50vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-navy/70" aria-hidden="true" />
          <div className="relative h-full flex flex-col justify-end p-10 xl:p-14 text-white">
            <h1 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight max-w-md">
              Trade Digital Assets with Confidence
            </h1>
            <p className="text-sm text-white/75 mt-3 max-w-md">
              Every listing is verified and every payment is held in escrow
              until you confirm receipt.
            </p>
            <ul className="mt-8 space-y-3 text-sm font-semibold">
              {[
                { icon: VerifiedUserIcon, label: "Verified Sellers" },
                { icon: ShieldOutlinedIcon, label: "Secure Payments" },
                { icon: SupportAgentOutlinedIcon, label: "24/7 Support" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
                    <Icon className="!text-[18px]" aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right form */}
        <div className="flex items-center justify-center px-4 sm:px-6 py-10 sm:py-14">
          <div className="w-full max-w-md">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Welcome back
            </h2>
            <p className="text-sm text-gray-500 mt-1.5">
              Sign in to your AccoMarket account to manage orders and listings.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="signin-email" className="text-xs font-bold text-navy">
                  Email or Username
                </label>
                <div className="relative">
                  <MailOutlineIcon
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 !text-[18px] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="signin-email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="username"
                    required
                    className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-beige rounded-xl focus:outline-none focus:border-brand-500 text-gray-900"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="signin-password" className="text-xs font-bold text-navy">
                  Password
                </label>
                <div className="relative">
                  <LockOutlinedIcon
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 !text-[18px] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="signin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                    className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-beige rounded-xl focus:outline-none focus:border-brand-500 text-gray-900"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-gray-600 font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded accent-brand-500"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => showToast("Password reset is not available in this demo", "info")}
                  className="font-bold text-brand-500 hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-sm shadow-xs transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </form>

            <div className="flex items-center gap-3 my-6">
              <span className="flex-1 h-px bg-beige" aria-hidden="true" />
              <span className="text-xs text-gray-400 font-medium">or sign in with</span>
              <span className="flex-1 h-px bg-beige" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={demoSignIn}
                className="py-3 px-3 sm:px-4 rounded-xl border border-beige bg-white text-[13px] sm:text-sm font-bold text-navy hover:bg-ivory transition-colors cursor-pointer"
              >
                Continue with Google
              </button>
              <button
                type="button"
                onClick={demoSignIn}
                className="py-3 px-3 sm:px-4 rounded-xl border border-beige bg-white text-[13px] sm:text-sm font-bold text-navy hover:bg-ivory transition-colors cursor-pointer"
              >
                Continue with Discord
              </button>
            </div>

            <p className="text-xs text-gray-400 text-center mt-6">
              Demo sign-in — authentication is pre-configured for this demo.
              No real sign-in takes place.
            </p>
            <p className="text-sm text-gray-500 text-center mt-4">
              New to AccoMarket?{" "}
              <Link href="/#all-accounts" className="font-bold text-brand-500 hover:underline">
                Browse the marketplace
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="bg-navy py-6 text-center text-xs text-white/60">
        © 2026 AccoMarket. Verified Digital Assets & Institutional Escrow Clearing.
      </footer>
    </div>
  );
}
