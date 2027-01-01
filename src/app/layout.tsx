import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { RouteTransition } from "@/components/RouteTransition";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Fridge Repair in Kakinada | Inti Tarun Services",
    template: "%s | Kakinada Fridge Care",
  },
  description:
    "Fridge repair in Kakinada through independent local technicians. Request single-door, double-door and side-by-side refrigerator service via WhatsApp.",
  authors: [{ name: SITE_CONFIG.fullBrandLabel }],
  creator: SITE_CONFIG.operatorName,
  publisher: SITE_CONFIG.operatorName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.brandName,
    title: "Fridge Repair in Kakinada | Inti Tarun Services",
    description:
      "Fridge repair in Kakinada through independent local technicians. Request single-door, double-door and side-by-side refrigerator service via WhatsApp.",
    images: [SITE_CONFIG.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fridge Repair in Kakinada | Inti Tarun Services",
    description:
      "Request independent local fridge technicians in Kakinada via WhatsApp or call +91 98481 51735.",
    images: [SITE_CONFIG.ogImage.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#0F172A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
