"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Single Door", href: "/single-door-fridge-repair-kakinada" },
  { label: "Double Door", href: "/double-door-fridge-repair-kakinada" },
  { label: "Side-by-Side", href: "/side-by-side-refrigerator-repair-kakinada" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="bg-[#0F172A] text-white">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-4 text-xs font-semibold sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
            <span className="truncate">
              Doorstep Fridge Repair —{" "}
              <strong className="font-extrabold text-sky-300">All Over Kakinada</strong>
            </span>
          </div>
          <div className="hidden shrink-0 items-center gap-1.5 text-slate-200 sm:flex">
            <Clock className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>60-Min Arrival • {SITE_CONFIG.serviceHours}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-[#0F172A] transition-colors duration-300 hover:text-[#0369A1]"
        >
          <Image
            src={SITE_CONFIG.logoPath}
            alt={`${SITE_CONFIG.brandName} logo`}
            width={54}
            height={36}
            priority
            className="h-9 w-[54px] shrink-0 rounded-lg bg-black object-contain ring-1 ring-slate-200 shadow-xs"
          />
          <span className="truncate text-sm font-bold tracking-tight sm:text-base">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-300 ${
                  isActive
                    ? "bg-sky-50 text-[#0369A1]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#0284C7]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE_CONFIG.telLink}
            aria-label="Call Now"
            className="hidden items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-slate-800 sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={buildWhatsAppUrl(buildServiceBookingMessage("Doorstep Fridge Checkup"))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book on WhatsApp"
            className="hidden items-center gap-1.5 rounded-lg bg-[#15803D] px-3.5 py-2 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#166534] sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors duration-300 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="mobile-drawer-open border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenForPath(null)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                      isActive
                        ? "bg-sky-50 text-[#0369A1]"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
