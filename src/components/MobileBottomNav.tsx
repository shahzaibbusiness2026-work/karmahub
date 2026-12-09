"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: HomeOutlinedIcon },
  { href: "/#categories", label: "Categories", icon: GridViewOutlinedIcon },
  { href: "/dashboard", label: "Orders", icon: ReceiptLongOutlinedIcon },
  { href: "/dashboard#wishlist", label: "Favorites", icon: FavoriteBorderOutlinedIcon },
  { href: "/signin", label: "Account", icon: PersonOutlineOutlinedIcon },
] as const;

/**
 * Mobile-only bottom navigation (mockup). Fixed to the bottom of the
 * viewport below the md breakpoint; desktop keeps the header nav.
 * "Favorites" opens the dashboard wishlist section — there is no
 * standalone favourites page, and favourites are not persisted yet.
 */
export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-beige shadow-[0_-2px_12px_rgba(15,30,46,0.08)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-5">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname === href.split("#")[0] && href.split("#")[0] !== "/";
          return (
            <li key={label}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-bold transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none ${
                  isActive ? "text-brand-500" : "text-gray-500 hover:text-navy"
                }`}
              >
                <Icon className="!text-[22px]" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
