import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const SITE_URL = "https://garspec.com"; // TODO: replace with the live domain before launch

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "GarSpec — One Tool. Every Tech Pack.",
  description:
    "GarSpec is the visual tech pack builder for designers who'd rather make garments than wrestle documents. Pin your specs straight onto your design and export a factory-ready tech pack — in hours, not weeks.",
  keywords: [
    "tech pack",
    "tech pack builder",
    "fashion design software",
    "garment specification",
    "bill of materials",
    "fashion students",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "GarSpec",
    title: "GarSpec — One Tool. Every Tech Pack.",
    description:
      "The visual tech pack builder for fashion students, founders, and small teams. Pin your specs onto your design. Export a factory-ready PDF. £29/month for everything — students free.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "GarSpec — One Tool. Every Tech Pack." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GarSpec — One Tool. Every Tech Pack.",
    description:
      "The visual tech pack builder for fashion students, founders, and small teams. Pin your specs onto your design. Export a factory-ready PDF.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F7",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {/* Without JS, reveal-on-scroll content must still be visible */}
        <noscript>
          <style>{`.reveal-guard{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
