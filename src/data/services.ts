export interface ServiceCatalogItem {
  id: string;
  title: string;
  shortTitle: string;
  pricingLabel: string;
  badge: string;
  rating: string;
  completedCount: string;
  scope: string;
  inclusions: string[];
  href: string;
  image: string;
  imageAlt: string;
}

export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    id: "side-by-side-refrigerator",
    title: "Side-by-side door Refrigerator checkup",
    shortTitle: "Side-by-Side Refrigerator",
    pricingLabel: "Discuss Directly",
    badge: "4.9★ Rated • 100+ Services Last Month",
    rating: "4.9",
    completedCount: "100+ Services Last Month",
    scope:
      "Complete cooling diagnosis, inverter compressor check, ice/water dispenser inspection, digital display PCB check, and door seal test. Discuss pricing directly before repair.",
    inclusions: [
      "Complete dual-zone cooling & airflow diagnosis",
      "Inverter compressor & start relay check",
      "Ice maker & water dispenser valve inspection",
      "Digital display PCB, damper & door seal test",
    ],
    href: "/side-by-side-refrigerator-repair-kakinada",
    image: "/images/services/side-by-side-refrigerator.jpg",
    imageAlt: "Technician inspecting a side-by-side refrigerator cooling panel and dispenser",
  },
  {
    id: "single-door-refrigerator",
    title: "Single door Refrigerator checkup",
    shortTitle: "Single Door Refrigerator",
    pricingLabel: "Discuss Directly",
    badge: "4.9★ Rated • 1k+ Services Completed",
    rating: "4.9",
    completedCount: "1k+ Services Completed",
    scope:
      "Direct-cool cooling coil inspection, thermostat & defrost button testing, relay/OLP check, and magnetic gasket inspection. Discuss pricing directly before repair.",
    inclusions: [
      "Direct-cool freezer coil & refrigerant inspection",
      "Thermostat & manual defrost button testing",
      "Compressor relay / OLP overload protector check",
      "Magnetic door rubber gasket & cabinet seal test",
    ],
    href: "/single-door-fridge-repair-kakinada",
    image: "/images/services/single-door-refrigerator.jpg",
    imageAlt: "Technician testing a single door direct-cool refrigerator thermostat and freezer coil",
  },
  {
    id: "double-door-non-inverter",
    title: "Double door (non inverter) Refrigerator checkup",
    shortTitle: "Double Door (Non-Inverter)",
    pricingLabel: "Discuss Directly",
    badge: "4.9★ Rated • 1.2k+ Services Done",
    rating: "4.9",
    completedCount: "1.2k+ Services Done",
    scope:
      "Frost-free defrost heater, bimetal thermal fuse, timer check, evaporator fan motor diagnosis, and drain line blockage check. Discuss pricing directly before repair.",
    inclusions: [
      "Frost-free defrost heater & bimetal thermal fuse test",
      "Defrost timer & cooling thermostat calibration",
      "Evaporator fan motor & freezer duct airflow check",
      "Drain line blockage & water tray leakage check",
    ],
    href: "/double-door-fridge-repair-kakinada",
    image: "/images/services/double-door-non-inverter.jpg",
    imageAlt: "Technician inspecting a double door frost-free refrigerator freezer airflow vents",
  },
  {
    id: "double-door-inverter",
    title: "Double door (inverter) refrigerator checkup",
    shortTitle: "Double Door (Inverter)",
    pricingLabel: "Discuss Directly",
    badge: "4.9★ Rated • 800+ Services Done",
    rating: "4.9",
    completedCount: "800+ Services Done",
    scope:
      "Variable-speed inverter compressor testing, main inverter PCB & sensor diagnostics, damper control check, and R600a refrigerant pressure check. Discuss pricing directly before repair.",
    inclusions: [
      "Variable-speed inverter compressor RPM & load test",
      "Main inverter PCB, thermistor & NTC sensor diagnostics",
      "Convertible damper control & multi-airflow check",
      "R600a eco-refrigerant pressure & leak check",
    ],
    href: "/double-door-fridge-repair-kakinada",
    image: "/images/services/double-door-inverter.jpg",
    imageAlt: "Technician testing an inverter double door refrigerator compressor with a digital clamp meter",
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
    service: "Doorstep Fridge Visit & Fault Diagnosis (All Refrigerator Types)",
    details: "Full multi-point fridge inspection at your home all over Kakinada with direct consultation.",
    estimate: "Discuss Directly",
    tag: "Doorstep Visit",
  },
  {
    service: "Cooling Failure / Thermostat & Relay OLP Repair",
    details: "Fixes compressor tripping, weak cooling, or clicking sounds on single & double door fridges.",
    estimate: "Discuss Directly",
    tag: "Most Common",
  },
  {
    service: "R134a / R600a Gas Charging + Vacuum & Filter Dryer",
    details: "Nitrogen flush, leak brazing, deep vacuuming, anti-moisture dryer & OEM refrigerant refill.",
    estimate: "Discuss Directly",
    tag: "Gas & Leak Fix",
  },
  {
    service: "Freezer Ice Buildup / Defrost Heater, Timer & Bimetal",
    details: "Resolves frost-free double door freezer icing while bottom fridge stays warm.",
    estimate: "Discuss Directly",
    tag: "Double Door Fix",
  },
  {
    service: "Water Leakage & Drain Line Flushing",
    details: "Clears frozen defrost drain pipe, cleans evaporation tray, and fixes inside-fridge water pooling.",
    estimate: "Discuss Directly",
    tag: "Same-Day Fix",
  },
  {
    service: "Inverter PCB, Main Board & Sensor Diagnostics/Repair",
    details: "Component-level inverter board repair or genuine OEM PCB & NTC sensor replacement.",
    estimate: "Discuss Directly",
    tag: "Inverter Specialist",
  },
  {
    service: "Magnetic Door Rubber Gasket Replacement",
    details: "Stops cold air loss, heavy condensation, and compressor over-running with exact-fit gaskets.",
    estimate: "Discuss Directly",
    tag: "Energy Saver",
  },
  {
    service: "Side-by-Side Ice Maker, Dispenser & Damper Repair",
    details: "Fixes water dispenser valves, frozen ice chutes, dual-cooling dampers, and digital display faults.",
    estimate: "Discuss Directly",
    tag: "Side-by-Side Care",
  },
];

export const COMMON_ISSUES = [
  {
    title: "Cooling Failure",
    description:
      "Fridge light turns on but neither freezer nor lower compartment cools due to relay, thermostat, or gas loss.",
  },
  {
    title: "R134a / R600a Gas Charging",
    description:
      "Precision leak detection, vacuum purging, anti-moisture filter replacement, and calibrated refrigerant refilling.",
  },
  {
    title: "Freezer Ice Buildup",
    description:
      "Thick ice choking the freezer vents while the lower fridge section stays warm—fixed via defrost heater, bimetal, or fan repair.",
  },
  {
    title: "Water Leakage",
    description:
      "Water pooling under vegetable crisper or leaking onto your kitchen floor caused by blocked defrost drains or cracked trays.",
  },
  {
    title: "Compressor Relay & OLP",
    description:
      "Frequent clicking noises, tripping, or warm compressor body resolved quickly with genuine PTC relay & overload protectors.",
  },
  {
    title: "Inverter PCB Repair",
    description:
      "Flashing error codes, voltage fluctuation damage, and variable-speed compressor communication faults repaired at chip level.",
  },
  {
    title: "Door Rubber Gasket",
    description:
      "Torn or hardened magnetic door seals replaced so cold air stays locked inside and electricity bills drop immediately.",
  },
  {
    title: "Ice Maker & Dispenser Faults",
    description:
      "Side-by-side ice maker jams, water dispenser valve blockages, and motorized damper airflow issues fixed at home.",
  },
];
