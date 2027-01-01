"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { GENERAL_CHECKUP_OPTION } from "@/data/services";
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
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="bg-[#0F172A] text-white">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-4 text-[11px] font-semibold sm:px-6 sm:text-xs lg:px-8">
          <div className="min-w-0 truncate">
            <span>
              <strong className="font-extrabold text-sky-300">{SITE_CONFIG.operatorName}</strong>{" "}
              <span className="hidden sm:inline">• Independent Local Technicians • Kakinada</span>
              <span className="sm:hidden">• Online Coordinator</span>
            </span>
          </div>
          <a
            href={SITE_CONFIG.telLink}
            className="inline-flex shrink-0 items-center gap-1.5 text-sky-200 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{SITE_CONFIG.displayPhone}</span>
          </a>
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
            aria-label={`Call ${SITE_CONFIG.displayPhone}`}
            className="hidden items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-slate-800 sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>Call</span>
          </a>

          <a
            href={buildWhatsAppUrl(buildServiceBookingMessage(GENERAL_CHECKUP_OPTION.title))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send request on WhatsApp"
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
          <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
            <p className="font-semibold text-slate-800">{SITE_CONFIG.fullBrandLabel}</p>
            <p className="mt-1">
              Call / WhatsApp:{" "}
              <a href={SITE_CONFIG.telLink} className="font-bold text-[#0369A1]">
                {SITE_CONFIG.displayPhone}
              </a>
            </p>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
