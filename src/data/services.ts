export interface ServiceCatalogItem {
  id: string;
  title: string;
  shortTitle: string;
  pricingLabel: string;
  badge: string;
  scope: string;
  inclusions: string[];
  href: string;
  image: string;
  imageAlt: string;
}

export const GENERAL_CHECKUP_OPTION = {
  id: "general-fridge-checkup",
  title: "General Fridge Checkup",
} as const;

export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    id: "single-door-refrigerator",
    title: "Single Door Refrigerator Checkup",
    shortTitle: "Single Door Refrigerator",
    pricingLabel: "Confirm with Technician",
    badge: "Direct-Cool Models",
    scope:
      "Request an independent local fridge technician in Kakinada for direct-cool cooling coil checks, thermostat and defrost button testing, relay/OLP inspection, and door gasket assessment. Confirm inspection charges and estimates directly.",
    inclusions: [
      "Direct-cool evaporator coil and cooling inspection",
      "Thermostat and manual defrost button checks",
      "Compressor relay / overload protector (OLP) testing",
      "Magnetic door gasket and seal inspection",
    ],
    href: "/single-door-fridge-repair-kakinada",
    image: "/images/services/single-door-refrigerator.jpg",
    imageAlt: "Technician inspecting a single door direct-cool refrigerator thermostat and freezer coil",
  },
  {
    id: "double-door-non-inverter",
    title: "Double Door (Non-Inverter) Refrigerator Checkup",
    shortTitle: "Double Door (Non-Inverter)",
    pricingLabel: "Confirm with Technician",
    badge: "Frost-Free Models",
    scope:
      "Connect with a local technician for frost-free double-door refrigerator repair in Kakinada—covering defrost heater, bimetal fuse, timer, evaporator fan motor, and drain line checks. Discuss repair pricing before work begins.",
    inclusions: [
      "Defrost heater and bimetal thermal fuse testing",
      "Defrost timer and cooling thermostat checks",
      "Evaporator fan motor and freezer duct airflow review",
      "Drain line blockage and water tray inspection",
    ],
    href: "/double-door-fridge-repair-kakinada",
    image: "/images/services/double-door-non-inverter.jpg",
    imageAlt: "Technician inspecting a double door frost-free refrigerator freezer airflow vents",
  },
  {
    id: "double-door-inverter",
    title: "Double Door (Inverter) Refrigerator Checkup",
    shortTitle: "Double Door (Inverter)",
    pricingLabel: "Confirm with Technician",
    badge: "Inverter Models",
    scope:
      "Request refrigerator service in Kakinada for variable-speed inverter double-door models, including compressor testing, main PCB and sensor diagnostics, damper airflow checks, and refrigerant leak inspection.",
    inclusions: [
      "Variable-speed inverter compressor and load checks",
      "Main inverter PCB, thermistor, and NTC sensor diagnostics",
      "Air damper control and multi-airflow inspection",
      "Refrigerant pressure and leak assessment",
    ],
    href: "/double-door-fridge-repair-kakinada",
    image: "/images/services/double-door-inverter.jpg",
    imageAlt: "Technician testing an inverter double door refrigerator compressor with a digital clamp meter",
  },
  {
    id: "side-by-side-refrigerator",
    title: "Side-by-Side Refrigerator Checkup",
    shortTitle: "Side-by-Side Refrigerator",
    pricingLabel: "Confirm with Technician",
    badge: "Side-by-Side Models",
    scope:
      "Request a fridge technician in Kakinada for dual-zone cooling diagnostics, inverter compressor checks, ice/water dispenser inspection, digital display PCB checks, and door alignment assessment.",
    inclusions: [
      "Dual-zone cooling and airflow diagnostics",
      "Inverter compressor and start relay inspection",
      "Ice maker and water dispenser valve checks",
      "Digital display PCB, damper, and door seal review",
    ],
    href: "/side-by-side-refrigerator-repair-kakinada",
    image: "/images/services/side-by-side-refrigerator.jpg",
    imageAlt: "Technician inspecting a side-by-side refrigerator cooling panel and dispenser",
  },
];

export interface RateCardItem {
  service: string;
  details: string;
  estimate: string;
  tag: string;
}

export const TRANSPARENT_RATE_CARD: RateCardItem[] = [
  {
    service: "Doorstep Fridge Checkup & Fault Diagnosis",
    details:
      "Inspection request for single-door, double-door, or side-by-side refrigerators across Kakinada. Confirm inspection fee directly with the technician.",
    estimate: "Confirm on Call/WhatsApp",
    tag: "Inspection",
  },
  {
    service: "Cooling Loss / Thermostat & Relay OLP Check",
    details:
      "For compressor clicking, weak cooling, or non-starting units. Estimate depends on model and faulty component.",
    estimate: "Confirm after Checkup",
    tag: "Common Fault",
  },
  {
    service: "Refrigerant Leak Check & Gas Charging (R134a / R600a)",
    details:
      "Leak testing, line work, vacuuming, and refrigerant refilling only after proper diagnosis confirms gas loss.",
    estimate: "Confirm after Checkup",
    tag: "Gas & Leak",
  },
  {
    service: "Freezer Ice Buildup / Defrost Heater, Timer & Bimetal",
    details:
      "Diagnostic and part replacement requests when a frost-free freezer stays icy while the lower section warms up.",
    estimate: "Confirm after Checkup",
    tag: "Double Door",
  },
  {
    service: "Water Leakage & Drain Line Cleaning",
    details:
      "Addresses blocked defrost drains, overflow trays, or inside-fridge water pooling reported by households.",
    estimate: "Confirm after Checkup",
    tag: "Maintenance",
  },
  {
    service: "Inverter PCB, Main Board & Sensor Diagnostics",
    details:
      "Assessment of blinking error codes, voltage-related faults, or sensor issues; repair or part replacement quoted after inspection.",
    estimate: "Confirm after Checkup",
    tag: "Inverter",
  },
  {
    service: "Magnetic Door Rubber Gasket Inspection & Replacement",
    details:
      "Helps reduce warm air leaks and excess condensation. Replacement requires matching your exact brand and model.",
    estimate: "Confirm after Checkup",
    tag: "Door Seal",
  },
  {
    service: "Side-by-Side Ice Maker, Dispenser & Damper Service",
    details:
      "Inspection for water dispenser valves, frozen ice chutes, airflow dampers, and front display errors.",
    estimate: "Confirm after Checkup",
    tag: "Side-by-Side",
  },
];

export const COMMON_ISSUES = [
  {
    title: "Cooling Failure",
    description:
      "Light turns on but neither compartment cools—possible relay, thermostat, fan, sensor, or refrigerant issue requiring diagnosis.",
  },
  {
    title: "R134a / R600a Leak & Gas Check",
    description:
      "Refrigerant work should follow proper leak detection and pressure testing by a qualified technician.",
  },
  {
    title: "Freezer Ice Buildup",
    description:
      "Heavy frost blocking freezer vents while the fresh-food section stays warm often points to defrost or fan faults.",
  },
  {
    title: "Water Leakage",
    description:
      "Water under the crisper drawer or on the floor caused by clogged drains, condensation, or tray/door-seal issues.",
  },
  {
    title: "Compressor Relay & OLP",
    description:
      "Repeated clicking noises or tripping can indicate a weak relay, overload protector, or power/voltage problem.",
  },
  {
    title: "Inverter PCB Faults",
    description:
      "Error lights, power-cut damage, or compressor communication issues checked safely before any board replacement.",
  },
  {
    title: "Door Rubber Gasket Wear",
    description:
      "Loose, dirty, or torn door seals allow humid air inside and make the refrigerator run longer than normal.",
  },
  {
    title: "Ice Maker & Dispenser Issues",
    description:
      "Blocked water lines, inlet valve faults, or damper airflow issues in side-by-side refrigerators.",
  },
];
