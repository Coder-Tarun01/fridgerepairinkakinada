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

const PAGE_TITLE =
  "Double Door Inverter & Non-Inverter Fridge Repair in Kakinada";
const PAGE_DESCRIPTION =
  "Certified Double Door Fridge Repair in Kakinada for both Inverter & Non-Inverter refrigerators. Defrost heater, bimetal, timer, fan motor, inverter PCB & R600a gas check. Discuss pricing directly via Call or WhatsApp.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Double Door Inverter Refrigerator Repair Kakinada",
    "Double Door Fridge Repair Kakinada",
    "Frost Free Refrigerator Repair Kakinada",
    "Double door non inverter Refrigerator checkup Kakinada",
    "Fridge Repair in Kakinada",
  ],
  alternates: {
    canonical: PATH,
  },
  openGraph: {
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
};

const DOUBLE_DOOR_ISSUES: ServiceIssueDetail[] = [
  {
    symptom: "Freezer Cooling Normally, But Bottom Fridge Section Warm",
    cause: "Failed defrost heater, blown bimetal thermal fuse, stuck defrost timer, or evaporator fan failure choking air ducts with ice.",
    fix: "Full defrost circuit testing and replacement of heater, bimetal, timer, or fan motor.",
  },
  {
    symptom: "Inverter Fridge Not Starting or Showing PCB Error Light",
    cause: "Voltage spike damaging inverter driver PCB, faulty NTC thermistor, or locked variable-speed compressor.",
    fix: "Digital inverter PCB diagnostics, sensor replacement, and compressor load testing.",
  },
  {
    symptom: "Water Leaking Inside Bottom Shelf or Floor",
    cause: "Ice plug blocking the frost-free defrost drain funnel at the back of the evaporator.",
    fix: "Steam/warm-water drain line flushing and drain heater inspection.",
  },
  {
    symptom: "Weak Cooling After 3–5 Years of Use",
    cause: "Slow refrigerant micro-leak in condenser or capillary blockage reducing cooling capacity.",
    fix: "Nitrogen pressure leak check, brazing, vacuuming, and calibrated R600a / R134a charging.",
  },
];

const DOUBLE_DOOR_FAQS: FAQItem[] = [
  {
    question: "How do I know whether to book Inverter or Non-Inverter Double Door checkup?",
    answer:
      "Check the sticker on the front door—if it mentions 'Digital Inverter', 'Inverter Linear', or 'Smart Inverter', choose Inverter; otherwise choose Non-Inverter. Our technician tests both types and you can discuss pricing directly via Call or WhatsApp.",
  },
  {
    question: "Why is my double door freezer icy while the lower compartment stays warm?",
    answer:
      "In frost-free double door fridges, automatic defrost cycles melt coil ice every 8–12 hours. When the defrost heater, bimetal thermal fuse, defrost timer, or cooling fan fails, ice blocks the airflow vent going down to the fresh-food section.",
  },
  {
    question: "Can you repair Double Door Inverter PCB boards in Kakinada?",
    answer:
      "Yes. We diagnose main inverter PCBs, NTC temperature sensors, and variable-speed compressors using clamp meters and OEM test rigs—offering both component-level repair and genuine board replacement.",
  },
  {
    question: "How do I get the R600a gas charging quote after the checkup?",
    answer:
      "Depending on leak location and fridge capacity, our technician inspects the unit and discusses the exact vacuuming, filter dryer replacement, and R600a refrigerant charging quote directly with you before starting work.",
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
        h1="Double Door Inverter & Non-Inverter Fridge Repair in Kakinada"
        heroSummary="Specialized frost-free double door refrigerator service in Kakinada covering both Non-Inverter (defrost heater, bimetal, timer, fan motor) and Inverter (main PCB, sensors, R600a compressor) models—discuss pricing directly."
        services={[nonInverter, inverter]}
        defaultServiceId={inverter.id}
        checklistTitle="Double Door Checkup Categories"
        checklistItems={[
          "Frost-free defrost heater, bimetal thermal fuse & defrost timer inspection",
          "Evaporator fan motor speed & multi-duct airflow verification",
          "Inverter compressor frequency, main PCB & NTC thermistor diagnostics",
          "Convertible damper control & R600a / R134a refrigerant pressure test",
          "Defrost drain line clearing to stop inside water leakage",
        ]}
        issuesTitle="Double Door Refrigerator Problems We Fix"
        issues={DOUBLE_DOOR_ISSUES}
        faqs={DOUBLE_DOOR_FAQS}
        faqTitle="Double Door Refrigerator Repair FAQs — Kakinada"
      />
    </>
  );
}
