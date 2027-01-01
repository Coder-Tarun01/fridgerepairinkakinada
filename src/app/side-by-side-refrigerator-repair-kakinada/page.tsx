import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SERVICE_CATALOG } from "@/data/services";
import { FAQItem } from "@/data/kakinada";
import { buildBreadcrumbSchema, buildFAQSchema, buildServicePageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServicePageTemplate, ServiceIssueDetail } from "@/components/ServicePageTemplate";

const PATH = "/side-by-side-refrigerator-repair-kakinada";
const service = SERVICE_CATALOG.find((s) => s.id === "side-by-side-refrigerator")!;

const PAGE_TITLE = "Side-by-Side Refrigerator Repair in Kakinada | Checkup Request";
const PAGE_DESCRIPTION =
  "Request side-by-side refrigerator repair in Kakinada through independent local technicians for cooling, inverter PCB, ice maker & dispenser checks.";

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

const SIDE_BY_SIDE_ISSUES: ServiceIssueDetail[] = [
  {
    symptom: "Ice Maker or Water Dispenser Stopped Working",
    cause: "Frozen water line, inlet solenoid valve fault, clogged filter, or dispenser switch issue.",
    fix: "Inspect water supply, valve, filter, and dispenser mechanism before quoting parts.",
  },
  {
    symptom: "Fresh-Food Side Warm While Freezer Is Cold",
    cause: "Stuck motorized air damper, blocked vent, evaporator frost, or fan motor fault.",
    fix: "Airflow, damper, NTC thermistor, and fan assembly checks.",
  },
  {
    symptom: "Digital Display Blinking Error Codes",
    cause: "Power surge impact, sensor open-circuit, communication cable issue, or main PCB fault.",
    fix: "Diagnose error code, wiring continuity, sensors, and inverter board safely.",
  },
  {
    symptom: "Door Alignment & Condensation Near Seal",
    cause: "Uneven floor leveling, worn hinge parts, or dirty/damaged magnetic gaskets.",
    fix: "Door leveling, hinge inspection, and model-matched gasket review.",
  },
];

const SIDE_BY_SIDE_FAQS: FAQItem[] = [
  {
    question: "How do I request a side-by-side refrigerator checkup in Kakinada?",
    answer:
      "Use the WhatsApp request card or call +91 98481 51735 with your brand, model number, and symptom. We share your inquiry with an independent local technician who can confirm availability and inspection charges directly.",
  },
  {
    question: "Which side-by-side refrigerator brands can I inquire about?",
    answer:
      "You can ask about LG, Samsung, Bosch, Haier, Hitachi, Whirlpool, Panasonic, and other brands. Confirm technician familiarity and part availability for your specific model before the visit.",
  },
  {
    question: "Can water dispenser leaks and ice-maker issues be inspected at home?",
    answer:
      "Often yes, though exact repair feasibility depends on the fault and spare parts availability. Confirm details directly with the assigned independent technician.",
  },
  {
    question: "Do you publish fixed pricing or warranty terms?",
    answer:
      "No. Inti Tarun Services is an online coordinator with no physical shop. Inspection charges, repair estimates, parts, and any warranty must be confirmed directly with the technician.",
  },
];

export default function SideBySidePage() {
  return (
    <>
      <JsonLd
        data={[
          buildServicePageSchema(service, PATH, PAGE_TITLE, PAGE_DESCRIPTION),
          buildFAQSchema(SIDE_BY_SIDE_FAQS),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Side-by-Side Refrigerator Repair Kakinada", path: PATH },
          ]),
        ]}
      />
      <ServicePageTemplate
        breadcrumbLabel="Side-by-Side Refrigerator Repair"
        h1="Side-by-Side Refrigerator Repair in Kakinada"
        heroSummary="Request an independent local technician in Kakinada for side-by-side refrigerator diagnostics—dual-zone cooling, inverter PCB checks, ice/water dispensers, and door seal inspection."
        services={[service]}
        defaultServiceId={service.id}
        checklistTitle="Side-by-Side Checkup Scope"
        checklistItems={[
          "Dual-zone airflow and temperature verification",
          "Variable-speed inverter compressor and PCB communication checks",
          "Ice maker, water inlet valve, and dispenser switch inspection",
          "Digital front display, thermistor, and door switch testing",
          "Magnetic door gasket seal and hinge alignment review",
        ]}
        issuesTitle="Common Side-by-Side Refrigerator Symptoms"
        issues={SIDE_BY_SIDE_ISSUES}
        faqs={SIDE_BY_SIDE_FAQS}
        faqTitle="Side-by-Side Refrigerator Repair FAQs — Kakinada"
        relatedServices={[
          {
            label: "Double Door Fridge Repair in Kakinada",
            href: "/double-door-fridge-repair-kakinada",
            description: "Inverter and non-inverter frost-free checkup requests.",
          },
          {
            label: "Single Door Fridge Repair in Kakinada",
            href: "/single-door-fridge-repair-kakinada",
            description: "Direct-cool thermostat, relay/OLP, and excess ice checks.",
          },
          {
            label: "All Fridge Repair Services (Home)",
            href: "/",
            description: "Overview of fridge repair in Kakinada and troubleshooting guides.",
          },
        ]}
        relatedGuideSlugs={[
          "fridge-side-walls-hot-kakinada",
          "fridge-bad-smell-kakinada",
          "fridge-making-loud-noise-kakinada",
          "fridge-door-not-closing-door-seal-kakinada",
        ]}
      />
    </>
  );
}
