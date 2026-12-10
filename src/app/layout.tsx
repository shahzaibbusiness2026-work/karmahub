
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import ProofModal from "@/components/ProofModal";
import Toast from "@/components/Toast";
import MobileBottomNav from "@/components/MobileBottomNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "AccoMarket — Discover Digital Assets | Trusted Account Marketplace",
  description:
    "Find high-quality, verified digital accounts across Reddit, Instagram, Facebook, X, TikTok, YouTube, Discord, Game Pass and PlayStation. Secured by automated escrow — fast, transparent and easy.",
  robots: "index, follow",
  openGraph: {
    title: "AccoMarket — Trusted Digital Asset Marketplace",
    description: "Verified digital accounts with escrow protection. Browse listings across nine platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/*
          Material Symbols font loaded via Google Fonts CDN.
          This is kept as a link tag (not next/font) because Material Symbols
          uses variable font axes that next/font does not yet support fully.
          Using `display=swap` prevents FOIT.
        */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="font-sans bg-ivory text-navy antialiased min-h-screen flex flex-col pb-[calc(68px+env(safe-area-inset-bottom))] md:pb-0">
        <CartProvider>
          {children}
          <CartDrawer />
          <ProofModal />
          <Toast />
          <MobileBottomNav />
        </CartProvider>
      </body>
    </html>
  );
}

