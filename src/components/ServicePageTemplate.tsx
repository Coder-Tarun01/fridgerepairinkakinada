import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Info,
  Phone,
  Wrench,
} from "lucide-react";
import { ServiceCatalogItem } from "@/data/services";
import { FAQItem } from "@/data/kakinada";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { getAllPosts } from "@/lib/blog";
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

export interface RelatedLinkItem {
  label: string;
  href: string;
  description: string;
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
  relatedServices: RelatedLinkItem[];
  relatedGuideSlugs: string[];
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
  relatedServices,
  relatedGuideSlugs,
}: ServicePageTemplateProps) {
  const primaryService = services[0];
  const primaryWhatsApp = buildWhatsAppUrl(buildServiceBookingMessage(primaryService.title));

  const allPosts = getAllPosts();
  const postMap = new Map(allPosts.map((p) => [p.slug, p]));
  const relatedGuides = relatedGuideSlugs
    .map((slug) => postMap.get(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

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
              <span>Fridge Repair in Kakinada</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800">{breadcrumbLabel}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="hero-glide-1 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-bold text-[#0F172A]">
                <Wrench className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>{primaryService.badge} • {SITE_CONFIG.operatorName}</span>
              </div>

              <h1 className="hero-glide-1 mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
                {h1}
              </h1>

              <p className="hero-glide-2 mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                {heroSummary}
              </p>

              <div className="hero-glide-2 mt-6 flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]" aria-hidden="true" />
                <p className="text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
                  {SITE_CONFIG.disclosureShort} Availability, inspection charges, parts, and any
                  warranty must be confirmed directly with the assigned technician.{" "}
                  <Link
                    href="/service-disclosure"
                    className="font-bold text-[#0369A1] underline underline-offset-2 hover:text-[#0F172A]"
                  >
                    Disclosure
                  </Link>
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
                  <span>Send Request on WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label={`Call ${SITE_CONFIG.displayPhone}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-out hover:bg-slate-800 sm:text-base"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.displayPhone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroBookingCard
                defaultServiceId={defaultServiceId}
                heading={`Request ${breadcrumbLabel}`}
              />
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
                Share your brand, model, and symptoms when contacting us so the independent local
                technician knows what to check. Confirm inspection fees and estimates before work
                begins.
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
                      <p className="mt-2 text-sm text-slate-600">{service.scope}</p>
                      <a
                        href={buildWhatsAppUrl(buildServiceBookingMessage(service.title))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white transition-colors duration-200 hover:bg-[#166534] sm:text-sm"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Send Request on WhatsApp</span>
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

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-lg">
                <div className="flex items-center gap-2 text-sky-400">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Diagnostic Reference
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-white">{issuesTitle}</h2>
                <p className="mt-1.5 text-sm text-slate-300">
                  Common symptoms and typical areas an independent technician may inspect.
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
                        <strong className="text-white">Possible Cause:</strong> {issue.cause}
                      </p>
                      <p className="mt-1 text-xs text-emerald-300 sm:text-sm">
                        <strong className="text-white">Typical Check:</strong> {issue.fix}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {relatedGuides.length > 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Helpful Troubleshooting Guides</span>
                  </div>
                  <ul className="mt-4 divide-y divide-slate-100">
                    {relatedGuides.map((post) => (
                      <li key={post.slug} className="py-3 first:pt-0 last:pb-0">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group flex items-start justify-between gap-3 text-sm font-bold text-[#0F172A] hover:text-[#0369A1]"
                        >
                          <span>{post.title}</span>
                          <ArrowRight
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/blog"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0369A1] underline underline-offset-2 hover:text-[#0F172A]"
                  >
                    <span>Browse all troubleshooting guides</span>
                  </Link>
                </div>
              ) : null}

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-lg font-extrabold text-[#0F172A]">
                  Other Refrigerator Service Pages
                </h2>
                <div className="mt-4 space-y-3">
                  {relatedServices.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-sky-300"
                    >
                      <span className="flex items-center justify-between gap-2 text-sm font-bold text-[#0369A1]">
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-xs text-slate-600">{item.description}</span>
                    </Link>
                  ))}
                  <Link
                    href="/contact"
                    className="block rounded-xl border border-sky-200 bg-sky-50/70 p-4 transition-colors hover:border-sky-400"
                  >
                    <span className="flex items-center justify-between gap-2 text-sm font-bold text-[#0F172A]">
                      <span>Contact &amp; WhatsApp Request Page</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-xs text-slate-700">
                      Call {SITE_CONFIG.displayPhone} or prepare a WhatsApp inquiry.
                    </span>
                  </Link>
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
