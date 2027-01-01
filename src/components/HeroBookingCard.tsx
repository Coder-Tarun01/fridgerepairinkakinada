"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, MapPin, Phone, Wrench } from "lucide-react";
import { GENERAL_CHECKUP_OPTION, SERVICE_CATALOG } from "@/data/services";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface HeroBookingCardProps {
  defaultServiceId?: string;
  heading?: string;
  subheading?: string;
}

const SERVICE_OPTIONS = [
  GENERAL_CHECKUP_OPTION.title,
  ...SERVICE_CATALOG.map((service) => service.title),
];

export function HeroBookingCard({
  defaultServiceId,
  heading = "Request a Local Fridge Technician",
  subheading = "Opens a prefilled WhatsApp inquiry • Confirm availability & charges with the technician",
}: HeroBookingCardProps) {
  const initialService =
    (defaultServiceId
      ? SERVICE_CATALOG.find((s) => s.id === defaultServiceId)?.title
      : undefined) ?? GENERAL_CHECKUP_OPTION.title;

  const [selectedService, setSelectedService] = useState<string>(initialService);
  const [localityNote, setLocalityNote] = useState<string>("");
  const [issueNote, setIssueNote] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [requestReady, setRequestReady] = useState<boolean>(false);

  const trimmedLocality = localityNote.trim();
  const trimmedIssue = issueNote.trim();

  const areaForMessage = trimmedLocality ? `${trimmedLocality}, Kakinada` : "Kakinada";
  const baseMessage = buildServiceBookingMessage(selectedService, areaForMessage);
  const message = trimmedIssue ? `${baseMessage} Issue details: ${trimmedIssue}` : baseMessage;
  const whatsappUrl = buildWhatsAppUrl(message);

  function handleFieldChange<T>(setter: (val: T) => void, value: T) {
    setter(value);
    if (errorMessage) setErrorMessage("");
    if (requestReady) setRequestReady(false);
  }

  function handlePrepareClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!SERVICE_OPTIONS.includes(selectedService)) {
      event.preventDefault();
      setErrorMessage("Please choose a refrigerator service option before continuing.");
      return;
    }
    if (trimmedLocality.length > 120) {
      event.preventDefault();
      setErrorMessage("Please keep the area or landmark under 120 characters.");
      return;
    }
    if (trimmedIssue.length > 240) {
      event.preventDefault();
      setErrorMessage("Please keep the issue note under 240 characters.");
      return;
    }
    setErrorMessage("");
    setRequestReady(true);
  }

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-[#0F172A] p-5 text-white shadow-xl sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">{heading}</h2>
          <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">{subheading}</p>
        </div>
        <div className="shrink-0 rounded-xl bg-sky-500/15 px-3 py-1.5 text-right ring-1 ring-sky-400/30">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-sky-300">
            Pricing
          </span>
          <span className="text-xs font-extrabold text-white">Direct Quote</span>
        </div>
      </div>

      <div className="space-y-3.5">
        <div>
          <label
            htmlFor="booking-service-select"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-300"
          >
            <Wrench className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            Select Refrigerator Service
          </label>
          <select
            id="booking-service-select"
            value={selectedService}
            onChange={(e) => handleFieldChange(setSelectedService, e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-sm font-medium text-white transition-colors duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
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
            Area / Landmark in Kakinada (Optional)
          </label>
          <input
            id="booking-locality-input"
            type="text"
            maxLength={120}
            value={localityNote}
            onChange={(e) => handleFieldChange(setLocalityNote, e.target.value)}
            placeholder="Enter your area or landmark in Kakinada"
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
            maxLength={240}
            value={issueNote}
            onChange={(e) => handleFieldChange(setIssueNote, e.target.value)}
            placeholder="e.g., Samsung double-door fridge not cooling"
            className="w-full rounded-xl border border-slate-700 bg-slate-800/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 transition-colors duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
          />
        </div>

        {errorMessage ? (
          <p role="alert" className="rounded-lg border border-amber-400/40 bg-amber-950/50 px-3 py-2 text-xs text-amber-200">
            {errorMessage}
          </p>
        ) : null}

        <div className="pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handlePrepareClick}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-[#166534] sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Send Request on WhatsApp</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {requestReady ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-sky-400/40 bg-slate-800/90 p-3.5 text-xs text-slate-200"
          >
            <p className="flex items-center gap-1.5 text-sm font-bold text-sky-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>Your Service Request Is Ready!</span>
            </p>
            <p className="mt-1.5 leading-relaxed text-slate-200">
              WhatsApp should open with your prefilled inquiry. Please review and{" "}
              <strong>tap Send inside WhatsApp</strong> to complete your request — nothing is
              booked or confirmed until you message us and confirm directly with a technician.
            </p>
            <p className="mt-2 rounded-lg bg-slate-900/80 p-2 font-mono text-[11px] leading-relaxed text-slate-300 break-words">
              {message}
            </p>
          </div>
        ) : null}

        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-300">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
          <span>
            No backend or online booking form. Submitting opens WhatsApp on your device; necessary
            details are shared only with the relevant independent local technician.{" "}
            <Link
              href="/service-disclosure"
              className="font-semibold text-sky-300 underline underline-offset-2 hover:text-sky-200"
            >
              Disclosure
            </Link>
          </span>
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3 text-xs text-slate-300">
          <span>No physical shop • Online coordinator</span>
          <a
            href={SITE_CONFIG.telLink}
            aria-label={`Call ${SITE_CONFIG.displayPhone}`}
            className="inline-flex items-center gap-1.5 font-semibold text-sky-300 transition-colors duration-200 hover:text-sky-200"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call {SITE_CONFIG.displayPhone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
