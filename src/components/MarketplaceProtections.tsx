"use client";

import React from "react";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import HistoryToggleOffOutlinedIcon from "@mui/icons-material/HistoryToggleOffOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import type { SvgIconComponent } from "@mui/icons-material";

interface Protection {
  Icon: SvgIconComponent;
  iconColor: string;
  iconBg: string;
  iconBorder: string;
  title: string;
  description: string;
}

const PROTECTIONS: Protection[] = [
  {
    Icon: ShieldOutlinedIcon,
    iconColor: "text-brand-600",
    iconBg: "bg-brand-50",
    iconBorder: "border-brand-100",
    title: "Automated Escrow Clearing",
    description: "Funds held securely until credentials & 2FA are transferred.",
  },
  {
    Icon: VerifiedUserOutlinedIcon,
    iconColor: "text-brand-600",
    iconBg: "bg-brand-50",
    iconBorder: "border-brand-100",
    title: "Audited History & Clean Email",
    description: "0 shadowbans, genuine activity history, and original email handover.",
  },
  {
    Icon: HistoryToggleOffOutlinedIcon,
    iconColor: "text-brand-600",
    iconBg: "bg-brand-50",
    iconBorder: "border-brand-100",
    title: "48-Hour Inspection Window",
    description: "Full verification time with instant dispute resolution support.",
  },
  {
    // AccsZone "Replacement before login" pattern, worded to match the
    // existing honest policy (FAQ): dispute in the 48-hour window and
    // funds are refunded; every order includes 15-day insurance.
    Icon: SwapHorizOutlinedIcon,
    iconColor: "text-brand-600",
    iconBg: "bg-brand-50",
    iconBorder: "border-brand-100",
    title: "Replacement Before Login",
    description:
      "If the credentials do not match the audited metrics, open a dispute in the 48-hour window and funds are refunded — covered by 15-day insurance.",
  },
];

export default function MarketplaceProtections() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-beige/70 border border-[#E9DED0] rounded-2xl p-3.5 sm:p-4 shadow-xs">
      <h2 id="why-choose-heading" className="text-xl sm:text-2xl font-extrabold text-navy tracking-tight px-1 pb-3">
        Why Choose AccoMarket
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none m-0 p-0">
        {PROTECTIONS.map(({ Icon, iconColor, iconBg, iconBorder, title, description }, index) => (
          <li
            key={title}
            className={`flex items-center gap-3 ${index > 0 ? "pt-2.5 sm:pt-0 sm:px-3" : "pt-1 sm:pt-0 sm:px-3 sm:pl-1"} ${index === PROTECTIONS.length - 1 ? "sm:pr-1" : ""}`}
          >
            <div className={`w-10 h-10 rounded-xl ${iconBg} ${iconColor} border ${iconBorder} flex items-center justify-center shrink-0`}>
              <Icon className="!text-[20px]" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-xs sm:text-[13px] font-bold text-navy leading-tight">{title}</h4>
              <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5 leading-normal">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
