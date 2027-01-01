import { Wrench } from "lucide-react";
import { SUPPORTED_BRANDS, SupportedBrand } from "@/data/kakinada";
import { BrandLogo } from "@/components/BrandLogo";

function BrandCard({ brand }: { brand: SupportedBrand }) {
  return (
    <div className="flex h-16 min-w-[168px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 shadow-xs transition-all duration-300 ease-out hover:border-sky-300 hover:shadow-sm">
      <BrandLogo brand={brand} />
    </div>
  );
}

export function BrandStrip() {
  return (
    <section
      aria-label="Major refrigerator brands"
      className="bg-slate-50 py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Multi-Brand Inquiries Welcome
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
              Refrigerator Service &amp; Maintenance for Major Brands
            </h2>
          </div>
          <p className="text-xs font-semibold text-slate-600 sm:text-sm">
            Direct Cool • Frost Free • Inverter • Side-by-Side
          </p>
        </div>

        <div className="brand-marquee-container relative mt-6 overflow-hidden py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-slate-50 to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-slate-50 to-transparent sm:w-16"
          />

          <div className="brand-marquee-track">
            <div className="flex shrink-0 items-center gap-3.5 pr-3.5">
              {SUPPORTED_BRANDS.map((brand) => (
                <BrandCard key={brand} brand={brand} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-3.5 pr-3.5 motion-reduce:hidden"
            >
              {SUPPORTED_BRANDS.map((brand) => (
                <BrandCard key={`dup-${brand}`} brand={brand} />
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-600 sm:text-left">
          Brand names are shown only to indicate common refrigerator types customers request help
          for. We are an independent online coordinator and not an authorized service center for any
          brand.
        </p>
      </div>
    </section>
  );
}
