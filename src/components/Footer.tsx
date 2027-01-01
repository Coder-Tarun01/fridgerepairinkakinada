import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { GENERAL_CHECKUP_OPTION } from "@/data/services";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import PARTNER_BACKLINKS from "@/data/backlinks.json";

const SERVICE_LINKS = [
  {
    label: "Fridge Repair in Kakinada (Home)",
    href: "/",
  },
  {
    label: "Single Door Fridge Repair",
    href: "/single-door-fridge-repair-kakinada",
  },
  {
    label: "Double Door Fridge Repair",
    href: "/double-door-fridge-repair-kakinada",
  },
  {
    label: "Side-by-Side Refrigerator Repair",
    href: "/side-by-side-refrigerator-repair-kakinada",
  },
  {
    label: "Fridge Repair Blog & Maintenance Guides",
    href: "/blog",
  },
  {
    label: "Contact & WhatsApp Request",
    href: "/contact",
  },
  {
    label: "Service Disclosure & Privacy",
    href: "/service-disclosure",
  },
];

export function Footer() {
  const defaultWhatsapp = buildWhatsAppUrl(
    buildServiceBookingMessage(GENERAL_CHECKUP_OPTION.title)
  );
  const currentYear = new Date().getFullYear();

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
              <div>
                <span className="block text-base font-extrabold tracking-tight">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="block text-xs font-semibold text-sky-300">
                  {SITE_CONFIG.operatorName}
                </span>
              </div>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Online service coordinator connecting Kakinada residents with independent local
              refrigerator technicians. No physical shop. Availability, inspection charges, repair
              estimates, parts, and warranty must be confirmed with the technician.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <p className="flex items-center gap-2 font-bold text-white">
                <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <a href={SITE_CONFIG.telLink} className="hover:text-sky-300">
                  {SITE_CONFIG.displayPhone}
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label={`Call ${SITE_CONFIG.displayPhone}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-bold text-white transition-colors duration-200 hover:border-sky-400 hover:text-sky-300"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={defaultWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send request on WhatsApp"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-3 py-2 text-xs font-bold text-white transition-colors duration-200 hover:bg-[#166534]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Send Request on WhatsApp</span>
                </a>
              </div>
              <p className="flex items-start gap-2 text-xs text-slate-400">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                <span>
                  WhatsApp inquiries share only necessary request details with the relevant local
                  technician.{" "}
                  <Link
                    href="/service-disclosure"
                    className="font-semibold text-sky-300 underline underline-offset-2 hover:text-sky-200"
                  >
                    Read disclosure
                  </Link>
                  .
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Site Links &amp; Service Pages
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
              Service Area
            </h3>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <span>
                <strong className="text-white">Kakinada, Andhra Pradesh</strong> — Online
                coordination only (no walk-in shop). Confirm technician availability for your exact
                street or landmark directly on WhatsApp or call.
              </span>
            </p>

            <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-white">
              Our Other Kakinada Services
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm">
              {PARTNER_BACKLINKS.map((site, index) => (
                <li key={`${site.href}-${index}`}>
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
            © {currentYear} {SITE_CONFIG.fullBrandLabel}. Online service coordinator.
          </p>
          <p className="flex items-center gap-2 text-slate-300">
            <span>Operated by</span>
            <a
              href={SITE_CONFIG.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-sky-300 underline underline-offset-2 hover:text-sky-200"
            >
              <Image
                src={SITE_CONFIG.logoPath}
                alt="Inti Tarun Services logo"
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
