"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, Phone, Wrench } from "lucide-react";
import { SERVICE_COVERAGE_LABEL } from "@/data/kakinada";
import { SERVICE_CATALOG } from "@/data/services";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface HeroBookingCardProps {
  defaultServiceId?: string;
  heading?: string;
  subheading?: string;
}

export function HeroBookingCard({
  defaultServiceId,
  heading = "Book 60-Min Doorstep Checkup",
  subheading = "Instant WhatsApp slot confirmation • Discuss pricing directly before work starts",
}: HeroBookingCardProps) {
  const initialService =
    SERVICE_CATALOG.find((s) => s.id === defaultServiceId)?.title ?? SERVICE_CATALOG[0].title;

  const [selectedService, setSelectedService] = useState<string>(initialService);
  const [localityNote, setLocalityNote] = useState<string>("");
  const [issueNote, setIssueNote] = useState<string>("");

  const areaForMessage = localityNote.trim()
    ? `${localityNote.trim()}, Kakinada`
    : SERVICE_COVERAGE_LABEL;

  const message = issueNote.trim()
    ? `${buildServiceBookingMessage(selectedService, areaForMessage)} Issue note: ${issueNote.trim()}`
    : buildServiceBookingMessage(selectedService, areaForMessage);

  const whatsappUrl = buildWhatsAppUrl(message);

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-[#0F172A] p-5 text-white shadow-xl sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">{heading}</h2>
          <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">{subheading}</p>
        </div>
        <div className="shrink-0 rounded-xl bg-sky-500/15 px-3 py-1.5 text-right ring-1 ring-sky-400/30">
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-sky-300">
            Charges
          </span>
          <span className="text-sm font-extrabold text-white">Discuss Directly</span>
        </div>
      </div>

      <div className="space-y-3.5">
        <div>
          <label
            htmlFor="booking-service-select"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-300"
          >
            <Wrench className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            Select Refrigerator Checkup
          </label>
          <select
            id="booking-service-select"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-sm font-medium text-white transition-colors duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
          >
            {SERVICE_CATALOG.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-locality-input"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-300"
          >
            <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            Service Area: All Over Kakinada (Landmark Optional)
          </label>
          <input
            id="booking-locality-input"
            type="text"
            value={localityNote}
            onChange={(e) => setLocalityNote(e.target.value)}
            placeholder="All over Kakinada — enter street or landmark (optional)"
            className="w-full rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 transition-colors duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
          />
        </div>

        <div>
          <label
            htmlFor="booking-issue-input"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300"
          >
            Problem / Brand (Optional)
          </label>
          <input
            id="booking-issue-input"
            type="text"
            value={issueNote}
            onChange={(e) => setIssueNote(e.target.value)}
            placeholder="e.g., Samsung fridge not cooling / water leak"
            className="w-full rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 transition-colors duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
          />
        </div>

        <div className="pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-[#166534] sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Book via WhatsApp</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            Genuine OEM Spare Parts
          </span>
          <a
            href={SITE_CONFIG.telLink}
            aria-label="Call Now"
            className="inline-flex items-center gap-1.5 font-semibold text-sky-300 transition-colors duration-200 hover:text-sky-200"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Or Call Now</span>
          </a>
        </div>
      </div>
    </div>
  );
}
