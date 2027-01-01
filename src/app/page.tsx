import type { Metadata } from "next";
import Link from "next/link";
import { Info, Phone, Wrench } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { HOME_FAQS } from "@/data/kakinada";
import { GENERAL_CHECKUP_OPTION } from "@/data/services";
import { buildBreadcrumbSchema, buildFAQSchema, buildOrganizationSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HeroBookingCard } from "@/components/HeroBookingCard";
import { ServiceCardGrid } from "@/components/ServiceCardGrid";
import { RateCardAndIssues } from "@/components/RateCardAndIssues";
import { BrandStrip } from "@/components/BrandStrip";
import { KakinadaCoverage } from "@/components/KakinadaCoverage";
import { TroubleshootingGuides } from "@/components/TroubleshootingGuides";
import { CustomerReviews } from "@/components/CustomerReviews";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RevealSection } from "@/components/RevealSection";

const HOME_TITLE = "Fridge Repair in Kakinada | Inti Tarun Services";
const HOME_DESCRIPTION =
  "Fridge repair in Kakinada through independent local technicians. Request single-door, double-door and side-by-side refrigerator service via WhatsApp.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [SITE_CONFIG.ogImage.url],
  },
};

export default function HomePage() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    buildServiceBookingMessage(GENERAL_CHECKUP_OPTION.title)
  );

  return (
    <>
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildFAQSchema(HOME_FAQS),
          buildBreadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-sky-50/40 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="hero-glide-1 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-bold text-[#0F172A] shadow-2xs sm:text-sm">
                <Wrench className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.fullBrandLabel} • Online Service Coordinator
                </span>
              </div>

              <h1 className="hero-glide-1 mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
                Fridge Repair in Kakinada
              </h1>

              <p className="hero-glide-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                {SITE_CONFIG.operatorName} connects households and small businesses with
                independent local technicians for{" "}
                <strong>refrigerator repair in Kakinada</strong>,{" "}
                <strong>fridge service in Kakinada</strong>, and routine{" "}
                <strong>refrigerator maintenance in Kakinada</strong> across single-door,
                double-door (inverter &amp; non-inverter), and side-by-side models.
              </p>

              {/* Honest Coordinator Disclosure Callout */}
              <div className="hero-glide-2 mt-6 flex flex-col gap-2.5 rounded-2xl border border-sky-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]" aria-hidden="true" />
                  <p className="text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
                    <strong className="text-[#0F172A]">No physical shop:</strong> We coordinate
                    WhatsApp and phone requests only. Availability, inspection charges, repair
                    estimates, parts, and any warranty are confirmed directly with the independent
                    technician.{" "}
                    <Link
                      href="/service-disclosure"
                      className="font-bold text-[#0369A1] underline underline-offset-2 hover:text-[#0F172A]"
                    >
                      Service disclosure
                    </Link>
                  </p>
                </div>
              </div>

              <div className="hero-glide-3 mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-out hover:bg-[#166534] sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Send Request on WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label={`Call ${SITE_CONFIG.displayPhone}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-out hover:bg-slate-800 sm:text-base"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.displayPhone}</span>
                </a>
              </div>

              <div className="hero-glide-3 mt-6 grid grid-cols-1 gap-2.5 text-xs font-semibold text-slate-700 sm:grid-cols-3 sm:text-sm">
                <div className="rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                  Independent local fridge technicians
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                  WhatsApp-only inquiry (no backend form)
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                  Confirm charges before work begins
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
        <TroubleshootingGuides />
      </RevealSection>
      <CustomerReviews />
      <RevealSection>
        <KakinadaCoverage />
      </RevealSection>
      <RevealSection>
        <FaqAccordion faqs={HOME_FAQS} />
      </RevealSection>
    </>
  );
}
