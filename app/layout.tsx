import type { Metadata, Viewport } from "next";
import { Geist, Space_Grotesk } from "next/font/google";

import "@/app/globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSearchIndex } from "@/lib/data/cs2-api";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://artitrackz.com"),
  title: {
    default: "ArtiTrackz | CS2 Skin Intelligence & Discovery",
    template: "%s | ArtiTrackz"
  },
  description:
    "The premium CS2 skin intelligence platform. Discover skins, track market movers, explore collections, and access high-fidelity inspect commands with Apple-level design.",
  applicationName: "ArtiTrackz",
  keywords: [
    "CS2 Skins",
    "Counter-Strike 2 Skins",
    "CS2 Market Intelligence",
    "Skin Discovery",
    "CS2 Inspect Commands",
    "Rare CS2 Skins",
    "Skin Analytics",
    "CS2 Price Index"
  ],
  authors: [{ name: "ArtiTrackz Team" }],
  openGraph: {
    title: "ArtiTrackz | CS2 Skin Intelligence & Discovery",
    description:
      "A premium discovery and market intelligence platform for Counter-Strike 2 skins. Built for collectors, by collectors.",
    url: "https://artitrackz.com",
    siteName: "ArtiTrackz",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "ArtiTrackz | CS2 Skin Intelligence & Discovery",
    description: "Discover, compare, and understand CS2 skins with premium market analytics."
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505"
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchIndex = await getSearchIndex();

  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${spaceGrotesk.variable}`}>
        <div className="grain-overlay pointer-events-none fixed inset-0 z-[-1] opacity-[0.035]" />
        <SiteHeader searchIndex={searchIndex} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
