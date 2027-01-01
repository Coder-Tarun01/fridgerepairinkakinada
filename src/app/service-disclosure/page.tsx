import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info, Lock, Phone, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

const PATH = "/service-disclosure";
const PAGE_TITLE = "Service Disclosure & Privacy | Kakinada Fridge Care";
const PAGE_DESCRIPTION =
  "Service disclosure and WhatsApp privacy explanation for Inti Tarun Services (Kakinada Fridge Care), an online coordinator connecting customers with independent local technicians.";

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

export default function ServiceDisclosurePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Disclosure & Privacy", path: PATH },
        ])}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-[#0369A1] transition-colors hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fridge Repair in Kakinada</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800">Service Disclosure &amp; Privacy</span>
          </nav>

          <h1 className="text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
            Service Disclosure &amp; WhatsApp Privacy
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            Clear information about how {SITE_CONFIG.fullBrandLabel} operates and how WhatsApp
            inquiries are handled.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-[#0369A1]">
              <Info className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                1. Our Role as an Online Service Coordinator
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {SITE_CONFIG.fullBrandLabel} is an online service coordinator serving Kakinada.{" "}
              <strong>We do not have a physical repair shop or walk-in service center</strong>, and
              we are not an authorized service center for any refrigerator brand. Our website helps
              customers request contact with independent local refrigerator technicians.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-[#0369A1]">
              <Wrench className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                2. Confirming Charges, Parts &amp; Warranty
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              This website does not publish fixed repair prices, arrival-time guarantees, or
              warranty promises. Availability, inspection or visit charges, repair estimates, spare
              parts selection and pricing, and any service warranty must be confirmed directly with
              the assigned independent technician before work begins.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 text-[#0369A1]">
              <Lock className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                3. WhatsApp Inquiries &amp; Privacy
              </h2>
            </div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              <li>
                <strong>No online booking database:</strong> The request card on this website runs
                entirely in your browser to prepare a prefilled <code>wa.me</code> link. Clicking{" "}
                <em>Send Request on WhatsApp</em> does not submit a form to our server or confirm a
                booking.
              </li>
              <li>
                <strong>Customer-initiated messages:</strong> Nothing is sent until you review and
                send the message yourself inside WhatsApp (or call us directly).
              </li>
              <li>
                <strong>Sharing details with technicians:</strong> When you send an inquiry on
                WhatsApp or call, only the necessary details you provide (such as your area/landmark,
                appliance type, issue description, and contact number) are shared with the relevant
                independent local technician so they can follow up on your request. Please avoid
                sending sensitive personal or financial information.
              </li>
              <li>
                <strong>Third-party platform:</strong> WhatsApp messages are handled through
                WhatsApp&apos;s own platform and privacy terms.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-extrabold text-[#0F172A]">Contact Details</h2>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
              <Phone className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
              <a href={SITE_CONFIG.telLink} className="hover:text-[#0369A1]">
                {SITE_CONFIG.displayPhone}
              </a>
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold text-[#0369A1]">
              <Link href="/" className="underline underline-offset-2 hover:text-[#0F172A]">
                Back to Fridge Repair in Kakinada
              </Link>
              <Link href="/contact" className="underline underline-offset-2 hover:text-[#0F172A]">
                Contact &amp; WhatsApp Request
              </Link>
              <Link href="/blog" className="underline underline-offset-2 hover:text-[#0F172A]">
                Troubleshooting Guides
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
