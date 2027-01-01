import { AlertTriangle, BadgeIndianRupee, Info, Phone, Wrench } from "lucide-react";
import { COMMON_ISSUES, TRANSPARENT_RATE_CARD } from "@/data/services";
import { GENERAL_CHECKUP_OPTION } from "@/data/services";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function RateCardAndIssues() {
  const rateCardBookingUrl = buildWhatsAppUrl(
    buildServiceBookingMessage(GENERAL_CHECKUP_OPTION.title)
  );

  return (
    <section id="rate-card" className="border-y border-slate-200 bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              <BadgeIndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
              Pricing Expectations
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Common Fridge Service Requests &amp; Direct Pricing Discussion
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              We do not publish fixed rate cards because inspection charges, repair costs, parts,
              and warranty terms vary by brand, model, and independent technician. Discuss details
              directly before deciding to proceed.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
              <div className="grid grid-cols-12 border-b border-slate-200 bg-[#0F172A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                <div className="col-span-8">Service / Maintenance Item</div>
                <div className="col-span-4 text-right">Estimate</div>
              </div>
              <ul className="divide-y divide-slate-200">
                {TRANSPARENT_RATE_CARD.map((item) => (
                  <li
                    key={item.service}
                    className="grid grid-cols-12 items-start gap-2 bg-white px-4 py-3.5 transition-colors duration-200 hover:bg-slate-50 sm:px-5"
                  >
                    <div className="col-span-8 pr-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#0F172A]">{item.service}</span>
                        <span className="rounded bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-[#0369A1]">
                          {item.tag}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">{item.details}</p>
                    </div>
                    <div className="col-span-4 text-right text-xs font-bold text-[#0369A1] sm:text-sm">
                      {item.estimate}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-xs font-medium text-slate-800 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Info className="h-4 w-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
                Confirm inspection fees, repair estimates, parts &amp; any warranty with the technician
              </span>
              <a
                href={rateCardBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#15803D] underline underline-offset-2 hover:text-[#166534]"
              >
                Send Request on WhatsApp →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-lg">
              <div className="flex items-center gap-2 text-sky-400">
                <Wrench className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Repair &amp; Maintenance Issues
                </span>
              </div>
              <h3 className="mt-2 text-xl font-extrabold text-white">
                Common Refrigerator Issues Customers Report
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Share your symptom, brand, and model when inquiring so the local fridge technician
                in Kakinada knows what to inspect.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {COMMON_ISSUES.map((issue) => (
                  <div
                    key={issue.title}
                    className="rounded-xl border border-slate-800 bg-slate-800/60 p-3.5 transition-colors duration-200 hover:border-sky-500/40"
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                      <h4 className="text-sm font-bold text-white">{issue.title}</h4>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {issue.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4 text-xs text-slate-300">
                <a
                  href={SITE_CONFIG.telLink}
                  aria-label={`Call ${SITE_CONFIG.displayPhone}`}
                  className="inline-flex items-center gap-1.5 font-bold text-sky-300 hover:text-sky-200"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.displayPhone}</span>
                </a>
                <a
                  href={rateCardBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send request on WhatsApp"
                  className="inline-flex items-center gap-1.5 font-bold text-emerald-400 hover:text-emerald-300"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>WhatsApp Request</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
