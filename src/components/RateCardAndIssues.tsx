import { AlertTriangle, BadgeIndianRupee, CheckCircle2, Phone, ShieldCheck, Wrench } from "lucide-react";
import { COMMON_ISSUES, TRANSPARENT_RATE_CARD } from "@/data/services";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function RateCardAndIssues() {
  const rateCardBookingUrl = buildWhatsAppUrl(
    buildServiceBookingMessage("Doorstep Fridge Inspection")
  );

  return (
    <section id="rate-card" className="border-y border-slate-200 bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              <BadgeIndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
              Direct Estimate &amp; Scope
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Fridge Repair Services &amp; Transparent Consultation in Kakinada
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Discuss pricing directly on Call or WhatsApp. Our technician inspects your
              refrigerator at your doorstep and confirms the exact spare part &amp; service quote
              before repair.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70">
              <div className="grid grid-cols-12 border-b border-slate-200 bg-[#0F172A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                <div className="col-span-8">Repair / Checkup Item</div>
                <div className="col-span-4 text-right">Pricing</div>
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
                    <div className="col-span-4 text-right text-xs font-extrabold text-[#0369A1] sm:text-sm">
                      {item.estimate}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs font-medium text-emerald-950 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                Upfront approval before any part replacement • Genuine OEM spare parts
              </span>
              <a
                href={rateCardBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#15803D] underline underline-offset-2 hover:text-[#166534]"
              >
                Discuss on WhatsApp →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-lg">
              <div className="flex items-center gap-2 text-sky-400">
                <Wrench className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Same-Day Doorstep Fixes
                </span>
              </div>
              <h3 className="mt-2 text-xl font-extrabold text-white">
                Common Refrigerator Issues We Fix
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Our mobile vans across Kakinada carry R134a/R600a cylinders, relays, thermostats,
                defrost heaters, and inverter PCBs for first-visit resolution.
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
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Genuine Spare Parts
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={SITE_CONFIG.telLink}
                    aria-label="Call Now"
                    className="inline-flex items-center gap-1.5 font-bold text-sky-300 hover:text-sky-200"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={rateCardBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="inline-flex items-center gap-1.5 font-bold text-emerald-400 hover:text-emerald-300"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
