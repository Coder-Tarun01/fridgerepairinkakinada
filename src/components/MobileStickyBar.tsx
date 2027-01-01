import { Phone } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { GENERAL_CHECKUP_OPTION } from "@/data/services";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function MobileStickyBar() {
  const whatsappHref = buildWhatsAppUrl(
    buildServiceBookingMessage(GENERAL_CHECKUP_OPTION.title)
  );

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.12)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5">
        <a
          href={SITE_CONFIG.telLink}
          aria-label={`Call ${SITE_CONFIG.displayPhone}`}
          className="flex flex-col items-center justify-center rounded-xl bg-[#0F172A] px-2 py-2 text-white transition-colors duration-200 active:bg-slate-800"
        >
          <span className="flex items-center gap-1.5 text-sm font-bold">
            <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>Call Now</span>
          </span>
          <span className="text-[10px] font-medium text-sky-200">{SITE_CONFIG.displayPhone}</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Send request on WhatsApp"
          className="flex flex-col items-center justify-center rounded-xl bg-[#15803D] px-2 py-2 text-white transition-colors duration-200 active:bg-[#166534]"
        >
          <span className="flex items-center gap-1.5 text-sm font-bold">
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </span>
          <span className="text-[10px] font-medium text-emerald-100">Send Request</span>
        </a>
      </div>
    </div>
  );
}
