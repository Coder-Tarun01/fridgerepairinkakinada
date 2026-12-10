import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { SERVICE_COVERAGE_LABEL } from "@/data/kakinada";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroBookingCard } from "@/components/HeroBookingCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const PATH = "/contact";
const PAGE_TITLE = "Book Fridge Repair in Kakinada | Contact & Instant Dispatch";
const PAGE_DESCRIPTION =
  "Book a 60-minute doorstep fridge mechanic in Kakinada. Select your refrigerator service to discuss pricing directly via Call or WhatsApp.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    url: PATH,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
};

export default function ContactPage() {
  const directWhatsApp = buildWhatsAppUrl(
    buildServiceBookingMessage("Doorstep Fridge Checkup")
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact & Booking", path: PATH },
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
              <span>Home</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800">Contact &amp; Booking</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <span className="hero-glide-1 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                60-Minute Kakinada Dispatch Desk
              </span>

              <h1 className="hero-glide-1 mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
                Discuss &amp; Book Doorstep Fridge Checkup in Kakinada
              </h1>

              <p className="hero-glide-2 mt-4 text-base leading-relaxed text-slate-700">
                Select your refrigerator checkup using the booking card to send a pre-filled
                WhatsApp request, or call our dispatch helpline directly for immediate technician
                assignment.
              </p>

              <div className="hero-glide-3 mt-6 grid gap-4 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label="Call Now"
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 ease-out hover:border-sky-300 hover:shadow-sm"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Direct Call Helpline</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-sky-400">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xl font-black text-[#0F172A]">Call Now</span>
                  </div>
                  <span className="mt-2 text-xs font-semibold text-slate-600">
                    Tap to call • Instant technician dispatch
                  </span>
                </a>

                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Booking"
                  className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-xs transition-all duration-300 ease-out hover:border-emerald-400 hover:shadow-sm"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#15803D]">
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Booking</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15803D] text-white">
                      <WhatsAppIcon className="h-5 w-5" />
                    </span>
                    <span className="text-xl font-black text-[#0F172A]">WhatsApp</span>
                  </div>
                  <span className="mt-2 text-xs font-semibold text-emerald-900">
                    Discuss directly &amp; confirm visit slot
                  </span>
                </a>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">Service Hours</h2>
                    <p className="text-sm text-slate-600">
                      {SITE_CONFIG.serviceHours} (Open all 7 days, including Sundays &amp; holidays)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">
                      Service Coverage
                    </h2>
                    <p className="text-sm text-slate-600">
                      {SERVICE_COVERAGE_LABEL} — Full city and surrounding area doorstep coverage
                      with 60-minute technician arrival.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">Transparent Pricing Promise</h2>
                    <p className="text-sm text-slate-600">
                      Discuss pricing directly with our team before booking or after our doorstep
                      fault diagnosis—work starts only after your approval.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroBookingCard
                heading="Select Service & Book Instantly"
                subheading="Generates a pre-filled WhatsApp booking message for instant dispatch all over Kakinada"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
