import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SERVICE_CATALOG } from "@/data/services";
import { FAQItem } from "@/data/kakinada";
import { buildBreadcrumbSchema, buildFAQSchema, buildServicePageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServicePageTemplate, ServiceIssueDetail } from "@/components/ServicePageTemplate";

const PATH = "/single-door-fridge-repair-kakinada";
const service = SERVICE_CATALOG.find((s) => s.id === "single-door-refrigerator")!;

const PAGE_TITLE =
  "Single Door Fridge Repair in Kakinada | Doorstep Technician";
const PAGE_DESCRIPTION =
  "Need Single Door Fridge Repair in Kakinada? Doorstep checkup covering direct-cool coil inspection, thermostat & defrost button test, relay/OLP check & door gasket inspection. Discuss pricing directly via Call or WhatsApp.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Single Door Fridge Repair Kakinada",
    "Single door Refrigerator checkup Kakinada",
    "Direct Cool Fridge Mechanic Kakinada",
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
        url: service.image,
        width: 1248,
        height: 832,
        alt: service.imageAlt,
      },
      SITE_CONFIG.ogImage,
    ],
  },
};

const SINGLE_DOOR_ISSUES: ServiceIssueDetail[] = [
  {
    symptom: "Light Is On Inside, But Zero Cooling",
    cause: "Burned PTC start relay, faulty overload protector (OLP), or stuck thermostat dial.",
    fix: "Compressor winding test and instant relay/OLP or thermostat replacement.",
  },
  {
    symptom: "Excessive Ice Blockage & Push-Button Defrost Not Working",
    cause: "Jammed defrost button switch or thermostat capillary sensing bulb drift.",
    fix: "Thermostat assembly replacement and freezer drain tray clearing.",
  },
  {
    symptom: "Freezer Punctured With Knife During Ice Cleaning",
    cause: "Sharp knife pierce causing instant refrigerant gas escape and compressor oil moisture.",
    fix: "Aluminum freezer plate brazing/replacement, vacuum flushing, and R134a/R600a refill.",
  },
  {
    symptom: "Door Not Closing Tightly & Water Dripping Inside",
    cause: "Torn or stiff magnetic rubber gasket letting warm coastal air condense inside.",
    fix: "Exact-size magnetic door rubber gasket replacement for zero air leakage.",
  },
];

const SINGLE_DOOR_FAQS: FAQItem[] = [
  {
    question: "What does the Single door Refrigerator checkup cover in Kakinada?",
    answer:
      "It covers doorstep arrival anywhere in Kakinada plus full testing of your direct-cool freezer coil, thermostat and defrost button, compressor relay/OLP, electrical continuity, and magnetic door gasket. Discuss pricing directly via Call or WhatsApp.",
  },
  {
    question: "Can a punctured single-door freezer plate be repaired at home?",
    answer:
      "Yes! If the freezer plate was accidentally punctured while scraping ice, turn off the fridge immediately to prevent moisture suction. Our Kakinada technician can seal or replace the evaporator plate, flush the line, and recharge gas on site.",
  },
  {
    question: "My single door fridge makes a 'click' sound every few minutes and stays warm. Why?",
    answer:
      "A repeated clicking sound usually means the overload protector (OLP) is tripping because of a weak PTC relay or low voltage. We carry genuine relays and OLPs for immediate doorstep replacement.",
  },
  {
    question: "How fast can you reach my home in Kakinada?",
    answer:
      "Our certified doorstep technicians cover all over Kakinada and reach homes across the city and surrounding areas within 60 minutes.",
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
        h1="Single Door Fridge Repair in Kakinada — 60-Min Doorstep Checkup"
        heroSummary="Trusted direct-cool single door refrigerator repair across Kakinada for LG, Samsung, Whirlpool, Godrej, and Haier. Same-day fixes for thermostat failure, relay/OLP tripping, freezer puncture, and gas charging—discuss pricing directly."
        services={[service]}
        defaultServiceId={service.id}
        checklistTitle="Single Door Refrigerator Checkup"
        checklistItems={[
          "Direct-cool evaporator plate & freezer cooling coil inspection",
          "Mechanical thermostat cut-in/cut-out & defrost push-button testing",
          "Compressor PTC relay, overload protector (OLP) & amp load check",
          "Refrigerant pressure & freezer leak detection check",
          "Magnetic door rubber gasket & drain tray inspection",
        ]}
        issuesTitle="Single Door Fridge Faults We Solve Fast"
        issues={SINGLE_DOOR_ISSUES}
        faqs={SINGLE_DOOR_FAQS}
        faqTitle="Single Door Fridge Repair FAQs — Kakinada"
      />
    </>
  );
}
