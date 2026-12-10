import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { RouteTransition } from "@/components/RouteTransition";
import { JsonLd } from "@/components/JsonLd";
import { buildLocalBusinessSchema } from "@/lib/schema";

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
    default: "Fridge Repair in Kakinada | 60-Min Doorstep Refrigerator Service",
    template: "%s | Kakinada Fridge Care",
  },
  description:
    "Need fast fridge repair in Kakinada? Certified doorstep technicians for Single Door, Double Door (Inverter & Non-Inverter) & Side-by-Side Refrigerators. Discuss pricing directly via Call or WhatsApp.",
  keywords: [
    "Fridge Repair in Kakinada",
    "Refrigerator Repair in Kakinada",
    "Doorstep Fridge Mechanic Kakinada",
    "Single Door Fridge Repair Kakinada",
    "Double Door Inverter Refrigerator Repair Kakinada",
    "Side by Side Refrigerator Repair Kakinada",
    "Kakinada Fridge Care",
  ],
  authors: [{ name: SITE_CONFIG.brandName }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  icons: {
    icon: [{ url: "/my%20logo.png", type: "image/png" }],
    apple: [{ url: "/my%20logo.png", type: "image/png" }],
  },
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
    title: "Fridge Repair in Kakinada | 60-Min Doorstep Refrigerator Service",
    description:
      "Need fast fridge repair in Kakinada? Certified doorstep technicians for Single Door, Double Door (Inverter & Non-Inverter) & Side-by-Side Refrigerators. Discuss pricing directly.",
    images: [SITE_CONFIG.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fridge Repair in Kakinada | 60-Min Doorstep Service",
    description:
      "60-minute doorstep fridge repair & checkup across Kakinada. Discuss pricing directly on Call or WhatsApp.",
    images: ["/my%20logo.png"],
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
        <JsonLd data={buildLocalBusinessSchema()} />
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
