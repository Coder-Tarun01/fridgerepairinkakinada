import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SERVICE_CATALOG } from "@/data/services";
import { FAQItem } from "@/data/kakinada";
import { buildBreadcrumbSchema, buildFAQSchema, buildServicePageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ServicePageTemplate, ServiceIssueDetail } from "@/components/ServicePageTemplate";

const PATH = "/side-by-side-refrigerator-repair-kakinada";
const service = SERVICE_CATALOG.find((s) => s.id === "side-by-side-refrigerator")!;

const PAGE_TITLE =
  "Side-by-Side Refrigerator Repair in Kakinada | Doorstep Checkup";
const PAGE_DESCRIPTION =
  "Expert Side-by-side door Refrigerator checkup & repair in Kakinada. Cooling diagnosis, inverter compressor check, ice/water dispenser inspection & digital PCB testing. Discuss pricing directly via Call or WhatsApp.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Side by Side Refrigerator Repair Kakinada",
    "Side-by-side door Refrigerator checkup Kakinada",
    "LG Samsung Side by Side Fridge Repair Kakinada",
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

const SIDE_BY_SIDE_ISSUES: ServiceIssueDetail[] = [
  {
    symptom: "Ice Maker or Water Dispenser Stopped Working",
    cause: "Frozen water line, faulty inlet solenoid valve, or jammed auger motor.",
    fix: "Line de-icing, inlet valve pressure test, and dispenser actuator replacement.",
  },
  {
    symptom: "Fresh Food Section Warm While Freezer Is Cold",
    cause: "Motorized damper control stuck closed, blocked twin-cooling air vent, or evaporator fan failure.",
    fix: "Damper motor calibration, NTC thermistor testing, and fan assembly replacement.",
  },
  {
    symptom: "Digital Display Blinking Error Codes",
    cause: "Voltage surge damage on main inverter PCB, communication cable fault, or sensor open-circuit.",
    fix: "Chip-level digital PCB diagnostics, sensor calibration, and voltage protection check.",
  },
  {
    symptom: "Door Alignment & Magnetic Gasket Condensation",
    cause: "Worn door hinge cams or hardened magnetic seal letting humid Kakinada air inside.",
    fix: "Door hinge leveling and OEM side-by-side magnetic gasket replacement.",
  },
];

const SIDE_BY_SIDE_FAQS: FAQItem[] = [
  {
    question: "How does pricing work for a Side-by-side door Refrigerator checkup in Kakinada?",
    answer:
      "You can discuss pricing directly via Call or WhatsApp before booking. Our doorstep inspection includes complete cooling diagnosis, inverter compressor test, ice/water dispenser inspection, digital display PCB check, and door seal test, with an upfront quote before repair.",
  },
  {
    question: "Do your Kakinada technicians repair Samsung, LG, and Bosch Side-by-Side fridges?",
    answer:
      "Yes. Our senior refrigerator specialists repair LG, Samsung, Bosch, Haier, Hitachi, Whirlpool, and Panasonic side-by-side and French-door inverter refrigerators all over Kakinada.",
  },
  {
    question: "Can you fix water dispenser leaks and ice-maker jams at home?",
    answer:
      "Yes. Almost all water dispenser valve, filter housing, and ice-maker issues are repaired right at your doorstep in Kakinada without transporting your heavy refrigerator.",
  },
  {
    question: "Do you carry R600a refrigerant for Side-by-Side inverter compressors?",
    answer:
      "Yes, our vans carry precision R600a and R134a gauges, vacuum pumps, and genuine filter dryers for leak sealing and calibrated gas charging on site.",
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
        h1="Side-by-Side Refrigerator Repair in Kakinada — Doorstep Checkup"
        heroSummary="Specialized doorstep technicians in Kakinada for LG, Samsung, Bosch, and Hitachi side-by-side refrigerators. Complete dual-zone cooling, inverter compressor, ice/water dispenser & digital PCB diagnosis—discuss pricing directly."
        services={[service]}
        defaultServiceId={service.id}
        checklistTitle="Side-by-Side Checkup Scope"
        checklistItems={[
          "Twin-cooling / dual-evaporator airflow & temperature verification",
          "Variable-speed inverter compressor amp draw & PCB communication check",
          "Ice maker mold heater, water inlet valve & dispenser switch check",
          "Digital front display panel, thermistor & door reed switch testing",
          "Twin magnetic door gasket seal & hinge alignment inspection",
        ]}
        issuesTitle="Side-by-Side Issues We Fix Same Day"
        issues={SIDE_BY_SIDE_ISSUES}
        faqs={SIDE_BY_SIDE_FAQS}
        faqTitle="Side-by-Side Refrigerator Repair FAQs — Kakinada"
      />
    </>
  );
}
