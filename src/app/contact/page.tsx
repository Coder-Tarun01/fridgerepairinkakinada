import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { GENERAL_CHECKUP_OPTION } from "@/data/services";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroBookingCard } from "@/components/HeroBookingCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const PATH = "/contact";
const PAGE_TITLE = "Contact & WhatsApp Request | Kakinada Fridge Care";
const PAGE_DESCRIPTION =
  "Contact Inti Tarun Services (Kakinada Fridge Care) to request an independent local fridge technician via WhatsApp or call +91 98481 51735. Online coordinator only; no physical shop.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    type: "website",
    url: PATH,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SITE_CONFIG.ogImage.url],
  },
};

export default function ContactPage() {
  const directWhatsApp = buildWhatsAppUrl(
    buildServiceBookingMessage(GENERAL_CHECKUP_OPTION.title)
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact & WhatsApp Request", path: PATH },
        ])}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-[#0369A1] transition-colors duration-200 hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fridge Repair in Kakinada</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800">Contact &amp; Request</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <span className="hero-glide-1 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                {SITE_CONFIG.operatorName} • Online Coordinator
              </span>

              <h1 className="hero-glide-1 mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
                Contact &amp; WhatsApp Service Request
              </h1>

              <p className="hero-glide-2 mt-4 text-base leading-relaxed text-slate-700">
                Use the request card to prepare a prefilled WhatsApp inquiry, or call{" "}
                <strong>{SITE_CONFIG.displayPhone}</strong> directly. We connect you with an
                independent local technician for{" "}
                <Link href="/" className="font-semibold text-[#0369A1] underline underline-offset-2">
                  fridge repair in Kakinada
                </Link>
                .
              </p>

              <div className="hero-glide-3 mt-6 grid gap-4 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label={`Call ${SITE_CONFIG.displayPhone}`}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 ease-out hover:border-sky-300 hover:shadow-sm"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Phone Inquiry</span>
                  </div>
                  <div className="mt-3 text-lg font-black text-[#0F172A] sm:text-xl">
                    {SITE_CONFIG.displayPhone}
                  </div>
                  <span className="mt-2 text-xs font-semibold text-slate-600">
                    Tap to call and discuss availability
                  </span>
                </a>

                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send request on WhatsApp"
                  className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-xs transition-all duration-300 ease-out hover:border-emerald-400 hover:shadow-sm"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#15803D]">
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Inquiry</span>
                  </div>
                  <div className="mt-3 text-lg font-black text-[#0F172A] sm:text-xl">
                    Send Request
                  </div>
                  <span className="mt-2 text-xs font-semibold text-emerald-900">
                    Opens WhatsApp with a prefilled message
                  </span>
                </a>
              </div>

              <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">Service Area (No Physical Shop)</h2>
                    <p className="text-sm text-slate-600">
                      Kakinada, Andhra Pradesh. {SITE_CONFIG.operatorName} has no physical repair
                      shop or walk-in counter.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">How Inquiries &amp; Privacy Work</h2>
                    <p className="text-sm text-slate-600">
                      This website does not store bookings in a database. Any details you choose to
                      send via WhatsApp or phone are used to coordinate your request and share
                      necessary information with the relevant local technician. Availability,
                      inspection charges, repair estimates, parts, and any warranty must be
                      confirmed directly with the technician.{" "}
                      <Link
                        href="/service-disclosure"
                        className="font-semibold text-[#0369A1] underline underline-offset-2"
                      >
                        Read full disclosure
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroBookingCard
                heading="Prepare a WhatsApp Service Request"
                subheading="Opens a prefilled WhatsApp message • Nothing is booked until you send it and confirm with a technician"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
