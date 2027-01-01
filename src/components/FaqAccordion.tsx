import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQItem } from "@/data/kakinada";

interface FaqAccordionProps {
  faqs: FAQItem[];
  title?: string;
  subtitle?: string;
}

export function FaqAccordion({
  faqs,
  title = "Fridge Repair in Kakinada — Frequently Asked Questions",
  subtitle = "Straightforward answers about how our online coordination works, WhatsApp requests, and confirming charges with independent local technicians.",
}: FaqAccordionProps) {
  return (
    <section id="faqs" className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Customer Help &amp; Disclosure FAQs
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">{subtitle}</p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={faq.question}
            open={index === 0}
            className="group rounded-2xl border border-slate-200 bg-white transition-all duration-300 ease-out open:border-sky-300 open:shadow-sm"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0F172A] transition-colors duration-300 hover:text-[#0369A1] sm:text-base">
              <span>{faq.question}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ease-out group-open:rotate-180 group-open:text-[#0284C7]"
                aria-hidden="true"
              />
            </summary>
            <div className="faq-answer border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
