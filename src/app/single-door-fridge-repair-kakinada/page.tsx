import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SERVICE_CATALOG } from "@/data/services";
import { FAQItem } from "@/data/kakinada";
import { buildBreadcrumbSchema, buildFAQSchema, buildServicePageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServicePageTemplate, ServiceIssueDetail } from "@/components/ServicePageTemplate";

const PATH = "/single-door-fridge-repair-kakinada";
const service = SERVICE_CATALOG.find((s) => s.id === "single-door-refrigerator")!;

const PAGE_TITLE = "Single Door Fridge Repair in Kakinada | Direct-Cool Service";
const PAGE_DESCRIPTION =
  "Request single-door fridge repair in Kakinada through independent local technicians for thermostat, relay/OLP, excess ice, and door gasket checks via WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: `${PAGE_TITLE} | Kakinada Fridge Care` },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    type: "website",
    url: PATH,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: service.image,
        width: 1248,
        height: 832,
        alt: service.imageAlt,
      },
      SITE_CONFIG.ogImage,
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [service.image],
  },
};

const SINGLE_DOOR_ISSUES: ServiceIssueDetail[] = [
  {
    symptom: "Light Is On Inside, But No Cooling",
    cause: "Possible faulty PTC start relay, overload protector (OLP), thermostat, or power issue.",
    fix: "Electrical continuity, relay/OLP, thermostat, and compressor checks before quoting repair.",
  },
  {
    symptom: "Excessive Ice Buildup & Defrost Button Issues",
    cause: "Stuck defrost push-button, drifted thermostat sensor, or door seal air leaks.",
    fix: "Thermostat assembly inspection and safe defrosting advice (never use sharp knives).",
  },
  {
    symptom: "Freezer Plate Punctured While Scraping Ice",
    cause: "Sharp tool damage can release refrigerant and introduce moisture into the cooling line.",
    fix: "Unplug immediately and request a qualified technician to inspect whether plate repair or replacement is viable.",
  },
  {
    symptom: "Door Not Closing Tightly or Condensation Inside",
    cause: "Worn, dirty, or hardened magnetic rubber gasket or misaligned hinges.",
    fix: "Door seal and alignment inspection; confirm exact model compatibility if replacement is needed.",
  },
];

const SINGLE_DOOR_FAQS: FAQItem[] = [
  {
    question: "What does a single-door refrigerator checkup inquiry cover in Kakinada?",
    answer:
      "You can request an independent local technician to inspect the direct-cool freezer coil, thermostat and defrost button, compressor relay/OLP, and magnetic door gasket. Confirm inspection charges directly before the visit.",
  },
  {
    question: "My single-door freezer was punctured with a knife. What should I do?",
    answer:
      "Switch off and unplug the refrigerator right away so moisture does not get pulled into the system. Send a WhatsApp inquiry describing the brand, model, and damage so a technician can advise on inspection options.",
  },
  {
    question: "Why does my single-door fridge click repeatedly and stay warm?",
    answer:
      "Repeated clicking can point to a tripping overload protector, start relay fault, or low voltage. A local fridge technician in Kakinada should test the electrical supply and compressor safely.",
  },
  {
    question: "How are pricing, spare parts, and warranty handled?",
    answer:
      "Inti Tarun Services is an online coordinator with no physical shop. Inspection charges, repair estimates, parts, and any warranty must be confirmed directly with the assigned independent technician.",
  },
];

export default function SingleDoorPage() {
  return (
    <>
      <JsonLd
        data={[
          buildServicePageSchema(service, PATH, PAGE_TITLE, PAGE_DESCRIPTION),
          buildFAQSchema(SINGLE_DOOR_FAQS),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Single Door Fridge Repair Kakinada", path: PATH },
          ]),
        ]}
      />
      <ServicePageTemplate
        breadcrumbLabel="Single Door Fridge Repair"
        h1="Single Door Fridge Repair in Kakinada"
        heroSummary="Request an independent local technician for direct-cool single-door refrigerator repair and maintenance in Kakinada. Share your brand, model, and issue via WhatsApp to discuss availability and inspection charges."
        services={[service]}
        defaultServiceId={service.id}
        checklistTitle="Single-Door Checkup Scope"
        checklistItems={[
          "Direct-cool evaporator plate and freezer coil inspection",
          "Mechanical thermostat and defrost push-button checks",
          "Compressor PTC relay, overload protector (OLP), and load testing",
          "Refrigerant leak assessment if cooling loss suggests sealed-system trouble",
          "Magnetic door rubber gasket and drain tray check",
        ]}
        issuesTitle="Common Single-Door Fridge Symptoms"
        issues={SINGLE_DOOR_ISSUES}
        faqs={SINGLE_DOOR_FAQS}
        faqTitle="Single-Door Fridge Repair FAQs — Kakinada"
        relatedServices={[
          {
            label: "Double Door Fridge Repair in Kakinada",
            href: "/double-door-fridge-repair-kakinada",
            description: "Inverter and non-inverter frost-free checkup requests.",
          },
          {
            label: "Side-by-Side Refrigerator Repair in Kakinada",
            href: "/side-by-side-refrigerator-repair-kakinada",
            description: "Dual-zone cooling, dispenser, and digital display diagnostics.",
          },
          {
            label: "All Fridge Repair Services (Home)",
            href: "/",
            description: "Overview of fridge repair in Kakinada and troubleshooting guides.",
          },
        ]}
        relatedGuideSlugs={[
          "single-door-fridge-excess-ice-buildup-kakinada",
          "fridge-door-not-closing-door-seal-kakinada",
          "why-is-my-fridge-not-cooling-kakinada-guide",
          "fridge-not-turning-on-after-power-cut-kakinada",
        ]}
      />
    </>
  );
}
