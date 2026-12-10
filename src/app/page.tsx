import type { Metadata } from "next";
import { CheckCircle2, Clock, Phone, ShieldCheck, Star } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { HOME_FAQS } from "@/data/kakinada";
import { buildBreadcrumbSchema, buildFAQSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HeroBookingCard } from "@/components/HeroBookingCard";
import { ServiceCardGrid } from "@/components/ServiceCardGrid";
import { RateCardAndIssues } from "@/components/RateCardAndIssues";
import { BrandStrip } from "@/components/BrandStrip";
import { KakinadaCoverage } from "@/components/KakinadaCoverage";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RevealSection } from "@/components/RevealSection";

export const metadata: Metadata = {
  title: {
    absolute: "Fridge Repair in Kakinada | 60-Min Doorstep Refrigerator Service",
  },
  description:
    "Need fast fridge repair in Kakinada? Certified doorstep technicians for Single Door, Double Door (Inverter & Non-Inverter) & Side-by-Side Refrigerators. Discuss pricing directly via Call or WhatsApp.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: "Fridge Repair in Kakinada | 60-Min Doorstep Refrigerator Service",
    description:
      "Need fast fridge repair in Kakinada? Certified doorstep technicians for Single Door, Double Door (Inverter & Non-Inverter) & Side-by-Side Refrigerators. Discuss pricing directly.",
    images: [SITE_CONFIG.ogImage],
  },
};

export default function HomePage() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    buildServiceBookingMessage("Doorstep Fridge Checkup")
  );

  return (
    <>
      <JsonLd
        data={[
          buildFAQSchema(HOME_FAQS),
          buildBreadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />

      {/* High-Converting Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-sky-50/40 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="hero-glide-1 inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-950 shadow-2xs sm:text-sm">
                <Star className="h-4 w-4 shrink-0 fill-amber-500 text-amber-500" aria-hidden="true" />
                <span>
                  4.9★ Rated (328.8k+ Verified Reviews) • Same-Day Doorstep Service in Kakinada
                </span>
              </div>

              <h1 className="hero-glide-1 mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                Trusted Fridge Repair in Kakinada — 60-Minute Doorstep Service
              </h1>

              <p className="hero-glide-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Fast, transparent doorstep refrigerator mechanic in Kakinada for Single Door, Double
                Door (Inverter &amp; Non-Inverter), and Side-by-Side refrigerators.
              </p>

              {/* Direct Discussion Callout */}
              <div className="hero-glide-2 mt-6 flex flex-col gap-3 rounded-2xl border border-sky-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-lg bg-[#0F172A] px-3 py-1.5 text-sm font-black tracking-tight text-white sm:text-base">
                    Discuss Directly
                  </span>
                  <span className="rounded-md bg-sky-100 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#0369A1]">
                    Direct Quote
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-700 sm:text-right sm:text-sm">
                  Discuss charges directly on Call or WhatsApp • Upfront approval before repair
                </p>
              </div>

              <div className="hero-glide-3 mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-out hover:bg-[#166534] sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Discuss &amp; Book on WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label="Call Now"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-out hover:bg-slate-800 sm:text-base"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="hero-glide-3 mt-6 grid grid-cols-1 gap-2.5 text-xs font-semibold text-slate-700 sm:grid-cols-3 sm:text-sm">
                <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <span>60-Min Technician Arrival</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span>Genuine OEM Spare Parts</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <span>Zero Hidden Charges</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroBookingCard />
            </div>
          </div>
        </div>
      </section>

      <RevealSection>
        <ServiceCardGrid />
      </RevealSection>
      <RevealSection>
        <RateCardAndIssues />
      </RevealSection>
      <RevealSection>
        <BrandStrip />
      </RevealSection>
      <RevealSection>
        <KakinadaCoverage />
      </RevealSection>
      <RevealSection>
        <FaqAccordion faqs={HOME_FAQS} />
      </RevealSection>
    </>
  );
}
