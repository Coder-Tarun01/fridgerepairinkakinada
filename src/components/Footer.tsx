import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { SERVICE_COVERAGE_LABEL } from "@/data/kakinada";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const PARTNER_BACKLINKS = [
  {
    label: "Washing Machine Repair in Kakinada",
    href: "https://washingmachinerepairinkakinada.taruninti.in/",
  },
  {
    label: "AC Repair in Kakinada",
    href: "https://acrepairinkakinada.taruninti.in/",
  },
];

const SERVICE_LINKS = [
  {
    label: "Side-by-Side Refrigerator Repair",
    href: "/side-by-side-refrigerator-repair-kakinada",
  },
  {
    label: "Single Door Fridge Repair",
    href: "/single-door-fridge-repair-kakinada",
  },
  {
    label: "Double Door Fridge Repair (Inverter & Non-Inverter)",
    href: "/double-door-fridge-repair-kakinada",
  },
  {
    label: "Fridge Repair Blog & Guides",
    href: "/blog",
  },
  {
    label: "Book Doorstep Fridge Service / Contact",
    href: "/contact",
  },
];

export function Footer() {
  const defaultWhatsapp = buildWhatsAppUrl(
    buildServiceBookingMessage("Doorstep Fridge Checkup")
  );

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] pb-24 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 text-white">
              <Image
                src={SITE_CONFIG.logoPath}
                alt={`${SITE_CONFIG.brandName} logo`}
                width={60}
                height={40}
                className="h-10 w-[60px] shrink-0 rounded-lg bg-black object-contain ring-1 ring-slate-700"
              />
              <span className="text-base font-extrabold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Certified 60-minute doorstep fridge &amp; refrigerator repair in Kakinada. Discuss
              pricing directly via Call or WhatsApp with genuine OEM spare parts and transparent
              doorstep service.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label="Call Now"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-bold text-white transition-colors duration-200 hover:border-sky-400 hover:text-sky-300"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={defaultWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book via WhatsApp"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-3 py-2 text-xs font-bold text-white transition-colors duration-200 hover:bg-[#166534]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Checkup</span>
                </a>
              </div>
              <p className="flex items-center gap-2 text-xs text-slate-300">
                <Clock className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>{SITE_CONFIG.serviceHours}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Dedicated Service Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors duration-200 hover:text-sky-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Service Coverage
            </h3>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <span>
                <strong className="text-white">{SERVICE_COVERAGE_LABEL}</strong> — Full doorstep
                fridge &amp; refrigerator repair service across every city neighborhood and
                surrounding area.
              </span>
            </p>
            <p className="mt-3 text-xs font-semibold text-sky-300">
              60-Min Doorstep Arrival • 7 Days a Week
            </p>

            <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-white">
              Our Other Kakinada Services
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm">
              {PARTNER_BACKLINKS.map((site) => (
                <li key={site.href}>
                  <a
                    href={site.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-slate-300 transition-colors duration-300 hover:text-sky-300"
                  >
                    <span>{site.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p className="text-slate-300">
            © 2026 {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-slate-300">
            <span>Digital Partner:</span>
            <a
              href={SITE_CONFIG.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-sky-300 underline underline-offset-2 hover:text-sky-200"
            >
              <Image
                src={SITE_CONFIG.logoPath}
                alt="Tarun Inti logo"
                width={24}
                height={16}
                className="h-4 w-6 rounded-xs bg-black object-contain ring-1 ring-slate-700"
              />
              <span>{SITE_CONFIG.creditLabel}</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
