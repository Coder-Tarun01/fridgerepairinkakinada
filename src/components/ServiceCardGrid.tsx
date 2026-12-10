import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import { SERVICE_CATALOG } from "@/data/services";
import { buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function ServiceCardGrid() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
            Doorstep Checkup &amp; Repair Catalog
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Doorstep Refrigerator Checkups in Kakinada
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Every visit includes complete multi-point fault diagnosis at your doorstep. Discuss
            pricing directly on Call or WhatsApp and approve your quote before any repair begins.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0369A1] transition-colors duration-200 hover:text-[#0F172A]"
        >
          <span>Schedule Instant Technician Visit</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {SERVICE_CATALOG.map((service) => {
          const bookingUrl = buildWhatsAppUrl(buildServiceBookingMessage(service.title));
          return (
            <article
              key={service.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-400 ease-out hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={1248}
                    height={832}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent p-3">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50/95 px-2.5 py-1 text-xs font-bold text-amber-950 shadow-xs">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                      <span>{service.badge}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pb-0">
                  <h3 className="text-lg font-extrabold leading-snug text-[#0F172A]">
                    {service.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-900 px-3 py-1 text-sm font-extrabold text-white">
                      {service.pricingLabel}
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                      Call / WhatsApp for Quote
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.scope}</p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.inclusions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 p-6 pt-4">
                <Link
                  href={service.href}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-[#0F172A] transition-colors duration-300 ease-out hover:border-slate-400 hover:bg-slate-50"
                >
                  <span>View Details</span>
                </Link>
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3.5 py-2.5 text-sm font-bold text-white transition-colors duration-300 ease-out hover:bg-[#166534]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Book Now</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
