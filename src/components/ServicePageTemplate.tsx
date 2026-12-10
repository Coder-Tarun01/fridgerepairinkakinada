import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";
import { ServiceCatalogItem } from "@/data/services";
import { FAQItem } from "@/data/kakinada";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HeroBookingCard } from "@/components/HeroBookingCard";
import { BrandStrip } from "@/components/BrandStrip";
import { KakinadaCoverage } from "@/components/KakinadaCoverage";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RevealSection } from "@/components/RevealSection";

export interface ServiceIssueDetail {
  symptom: string;
  cause: string;
  fix: string;
}

interface ServicePageTemplateProps {
  breadcrumbLabel: string;
  h1: string;
  heroSummary: string;
  services: ServiceCatalogItem[];
  defaultServiceId: string;
  checklistTitle: string;
  checklistItems: string[];
  issuesTitle: string;
  issues: ServiceIssueDetail[];
  faqs: FAQItem[];
  faqTitle: string;
}

export function ServicePageTemplate({
  breadcrumbLabel,
  h1,
  heroSummary,
  services,
  defaultServiceId,
  checklistTitle,
  checklistItems,
  issuesTitle,
  issues,
  faqs,
  faqTitle,
}: ServicePageTemplateProps) {
  const primaryService = services[0];
  const primaryWhatsApp = buildWhatsAppUrl(buildServiceBookingMessage(primaryService.title));

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100/70 py-10 sm:py-14">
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
            <span className="text-slate-800">{breadcrumbLabel}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="hero-glide-1 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-bold text-[#0F172A]">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                <span>{primaryService.badge} • Kakinada Doorstep Service</span>
              </div>

              <h1 className="hero-glide-1 mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
                {h1}
              </h1>

              <p className="hero-glide-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                {heroSummary}
              </p>

              <div className="hero-glide-2 mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                <span className="rounded-lg bg-[#0F172A] px-3 py-1.5 text-sm font-extrabold text-white">
                  Discuss Directly
                </span>
                <p className="text-xs font-semibold text-slate-700 sm:text-sm">
                  Discuss pricing directly via Call or WhatsApp • Upfront quote before repair
                </p>
              </div>

              <div className="hero-glide-3 mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={primaryWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-out hover:bg-[#166534] sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Discuss &amp; Book on WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label="Call Now"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-out hover:bg-slate-800 sm:text-base"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="hero-glide-3 mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-700 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  60-Min Doorstep Arrival
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                  Genuine OEM Spares
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                  All Over Kakinada
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroBookingCard defaultServiceId={defaultServiceId} />
            </div>
          </div>
        </div>
      </section>

      <RevealSection>
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
              {checklistTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Every doorstep inspection follows a strict technical diagnostic checklist—discuss
              pricing directly with our technician before any repair or spare replacement.
            </p>

            <div className="mt-6 space-y-4">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      width={1248}
                      height={832}
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold text-[#0F172A]">{service.title}</h3>
                      <span className="rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-bold text-white">
                        {service.pricingLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-amber-800">{service.badge}</p>
                    <p className="mt-2 text-sm text-slate-600">{service.scope}</p>
                    <a
                      href={buildWhatsAppUrl(buildServiceBookingMessage(service.title))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white transition-colors duration-200 hover:bg-[#166534] sm:text-sm"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Book {service.shortTitle} Checkup</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              {checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-lg">
              <div className="flex items-center gap-2 text-sky-400">
                <Wrench className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Diagnostic Guide
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-white">{issuesTitle}</h2>
              <p className="mt-1.5 text-sm text-slate-300">
                Common symptoms our Kakinada technicians diagnose and resolve on the same day.
              </p>

              <div className="mt-6 space-y-3.5">
                {issues.map((issue) => (
                  <div
                    key={issue.symptom}
                    className="rounded-xl border border-slate-800 bg-slate-800/60 p-4"
                  >
                    <h3 className="text-sm font-bold text-sky-300 sm:text-base">
                      {issue.symptom}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                      <strong className="text-white">Root Cause:</strong> {issue.cause}
                    </p>
                    <p className="mt-1 text-xs text-emerald-300 sm:text-sm">
                      <strong className="text-white">Doorstep Fix:</strong> {issue.fix}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </section>
      </RevealSection>

      <RevealSection>
        <BrandStrip />
      </RevealSection>
      <RevealSection>
        <KakinadaCoverage />
      </RevealSection>
      <RevealSection>
        <FaqAccordion faqs={faqs} title={faqTitle} />
      </RevealSection>
    </>
  );
}
