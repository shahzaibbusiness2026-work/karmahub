
import React from "react";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import BoltIcon from "@mui/icons-material/Bolt";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";
import type { SvgIconComponent } from "@mui/icons-material";

interface TrustPillar {
  Icon: SvgIconComponent;
  title: string;
  description: string;
}

const TRUST_PILLARS: TrustPillar[] = [
  {
    Icon: VerifiedUserOutlinedIcon,
    title: "Verified Listings",
    description: "Trusted sellers & quality offers",
  },
  {
    Icon: LockOutlinedIcon,
    title: "Secure Payments",
    description: "Your money is protected",
  },
  {
    Icon: BoltIcon,
    title: "Fast Delivery",
    description: "Get what you need, quickly",
  },
  {
    Icon: HeadsetMicOutlinedIcon,
    title: "Dedicated Support",
    description: "Help when you need it",
  },
];

export default function TrustRibbon() {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-beige shadow-xs">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 list-none m-0 p-0">
        {TRUST_PILLARS.map(({ Icon, title, description }) => (
          <li key={title} className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">
              <Icon className="!text-[24px]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-navy">{title}</p>
              <p className="text-xs text-gray-500">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

