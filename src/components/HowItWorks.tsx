import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import KeyIcon from "@mui/icons-material/Key";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const STEPS = [
  {
    step: "01",
    icon: <SearchIcon className="!text-[28px]" />,
    title: "Browse & Choose",
    description:
      "Filter by platform, age, price or niche. Every account includes a full audit certificate and shadowban report.",
    color: "bg-brand-50 text-brand-600 border-brand-100",
  },
  {
    step: "02",
    icon: <LockOutlinedIcon className="!text-[28px]" />,
    title: "Pay into Escrow",
    description:
      "Pay via card, PayPal or crypto. Your funds are held in automated escrow — never released until you approve the transfer.",
    color: "bg-brand-50 text-brand-600 border-brand-100",
  },
  {
    step: "03",
    icon: <KeyIcon className="!text-[28px]" />,
    title: "Receive & Inspect",
    description:
      "Log in and verify the account within the 48-hour inspection window. Once you approve, full credentials appear in your encrypted Vault.",
    color: "bg-brand-50 text-brand-600 border-brand-100",
  },
  {
    step: "04",
    icon: <CheckCircleIcon className="!text-[28px]" />,
    title: "Confirm & Done",
    description:
      "Confirm receipt and the funds release to the seller. If you do not confirm within 3 days and there is no dispute, receipt auto-confirms.",
    color: "bg-brand-50 text-brand-600 border-brand-100",
  },
] as const;

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="space-y-6">
      <div className="text-center">
        <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-brand-500 uppercase">
          — How It Works —
        </p>
        <h2 id="how-it-works-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight mt-2">
          How It Works
        </h2>
        <p className="text-sm text-gray-500 mt-1.5 max-w-lg mx-auto">
          From browsing to owning a verified account — four simple steps, fully protected by escrow.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-5 lg:gap-2 items-stretch">
        {STEPS.map(({ step, icon, title, description, color }, i) => (
          <React.Fragment key={step}>
            <div className="bg-white rounded-2xl p-5 border border-beige shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-xl ${color} border flex items-center justify-center shrink-0`}>
                  {icon}
                </div>
                <span className="text-3xl font-black text-beige select-none">{step}</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-navy mb-1">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
              </div>
            </div>
            {i < STEPS.length - 1 && (
              <div className="hidden lg:flex items-center justify-center text-brand-500" aria-hidden="true">
                <ArrowForwardIcon className="!text-[24px]" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
