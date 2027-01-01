import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SERVICE_CATALOG } from "@/data/services";
import { FAQItem } from "@/data/kakinada";
import { buildBreadcrumbSchema, buildFAQSchema, buildServicePageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServicePageTemplate, ServiceIssueDetail } from "@/components/ServicePageTemplate";

const PATH = "/double-door-fridge-repair-kakinada";
const nonInverter = SERVICE_CATALOG.find((s) => s.id === "double-door-non-inverter")!;
const inverter = SERVICE_CATALOG.find((s) => s.id === "double-door-inverter")!;

const PAGE_TITLE = "Double Door Fridge Repair in Kakinada | Inverter & Frost-Free";
const PAGE_DESCRIPTION =
  "Request double-door refrigerator repair in Kakinada for inverter and non-inverter frost-free models. Defrost, fan, PCB & cooling checks via WhatsApp.";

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
        url: inverter.image,
        width: 1248,
        height: 832,
        alt: inverter.imageAlt,
      },
      {
        url: nonInverter.image,
        width: 1248,
        height: 832,
        alt: nonInverter.imageAlt,
      },
      SITE_CONFIG.ogImage,
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [inverter.image],
  },
};

const DOUBLE_DOOR_ISSUES: ServiceIssueDetail[] = [
  {
    symptom: "Freezer Cold, Lower Fridge Compartment Warm",
    cause: "Possible blocked air vent, frost buildup, defrost heater/bimetal/timer fault, or evaporator fan issue.",
    fix: "Inspect airflow, defrost circuit components, and fan motor before recommending any part replacement.",
  },
  {
    symptom: "Inverter Fridge Not Starting or Showing Error Lights",
    cause: "Voltage surge impact on the main inverter PCB, faulty NTC sensor, or compressor fault.",
    fix: "Power supply, sensor, inverter PCB, and compressor diagnostics confirmed with the technician.",
  },
  {
    symptom: "Water Leaking Inside Bottom Shelf or Floor",
    cause: "Blocked defrost drain funnel, condensation, or door-seal air entry.",
    fix: "Drain line and evaporation tray inspection and cleaning.",
  },
  {
    symptom: "Weak Cooling Over Time",
    cause: "Dirty condenser coils, airflow restriction, fan wear, or possible refrigerant micro-leak.",
    fix: "Rule out maintenance causes first; pressure/leak testing required before any refrigerant work.",
  },
];

const DOUBLE_DOOR_FAQS: FAQItem[] = [
  {
    question: "Should I select Inverter or Non-Inverter double-door service?",
    answer:
      "Check the label on the refrigerator door—models marked 'Digital Inverter', 'Smart Inverter', or 'Inverter Linear' are inverter units. If you are unsure, select General Fridge Checkup and share a photo or model number on WhatsApp.",
  },
  {
    question: "Why is my double-door freezer cold while the bottom stays warm?",
    answer:
      "In frost-free models, a failed defrost heater, bimetal fuse, timer, damper, or evaporator fan can allow ice to block airflow to the fresh-food compartment. Check for blocked vents first, then request an inspection if temperatures remain warm.",
  },
  {
    question: "Can I ask about inverter PCB and sensor diagnostics in Kakinada?",
    answer:
      "Yes. Share the brand, model number, and blinking error code/pattern when sending your WhatsApp inquiry so we can connect you with an independent technician familiar with inverter refrigerators.",
  },
  {
    question: "Who confirms charges, spare parts, and warranty?",
    answer:
      "Inti Tarun Services is an online coordinator with no physical shop. Inspection fees, repair estimates, parts availability, and any warranty terms are confirmed directly with the assigned independent technician.",
  },
];

export default function DoubleDoorPage() {
  return (
    <>
      <JsonLd
        data={[
          buildServicePageSchema(
            [nonInverter, inverter],
            PATH,
            PAGE_TITLE,
            PAGE_DESCRIPTION
          ),
          buildFAQSchema(DOUBLE_DOOR_FAQS),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Double Door Fridge Repair Kakinada", path: PATH },
          ]),
        ]}
      />
      <ServicePageTemplate
        breadcrumbLabel="Double Door Fridge Repair"
        h1="Double Door Fridge Repair in Kakinada (Inverter & Non-Inverter)"
        heroSummary="Connect with independent local technicians for frost-free double-door refrigerator repair and maintenance in Kakinada—covering both conventional non-inverter and variable-speed inverter models."
        services={[nonInverter, inverter]}
        defaultServiceId={inverter.id}
        checklistTitle="Double-Door Checkup Categories"
        checklistItems={[
          "Frost-free defrost heater, bimetal thermal fuse, and timer checks",
          "Evaporator fan motor and multi-duct airflow inspection",
          "Inverter compressor, main PCB, and NTC sensor diagnostics",
          "Convertible damper control and refrigerant pressure assessment",
          "Defrost drain line inspection to investigate inside water leaks",
        ]}
        issuesTitle="Common Double-Door Refrigerator Symptoms"
        issues={DOUBLE_DOOR_ISSUES}
        faqs={DOUBLE_DOOR_FAQS}
        faqTitle="Double-Door Fridge Repair FAQs — Kakinada"
        relatedServices={[
          {
            label: "Single Door Fridge Repair in Kakinada",
            href: "/single-door-fridge-repair-kakinada",
            description: "Direct-cool thermostat, relay/OLP, and excess ice checks.",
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
          "freezer-cold-fridge-warm-kakinada-double-door",
          "fridge-keeps-running-kakinada",
          "fridge-freezing-food-kakinada-excess-cooling",
          "fridge-water-leakage-kakinada-causes-fixes",
        ]}
      />
    </>
  );
}
