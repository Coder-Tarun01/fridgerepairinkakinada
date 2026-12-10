export const SERVICE_COVERAGE_LABEL = "All Over Kakinada";

export const COVERAGE_SEGMENTS = [
  {
    title: "Homes & Apartments",
    description:
      "Same-day doorstep fridge repair across all residential colonies & gated communities all over Kakinada.",
  },
  {
    title: "Independent Houses & Villas",
    description: "60-minute refrigerator technician dispatch across Kakinada city limits & surrounding layouts.",
  },
  {
    title: "Hostels, PGs & Offices",
    description: "Priority refrigerator cooling & compressor support for student hostels, PGs, and workplaces.",
  },
  {
    title: "Shops, Bakeries & Restaurants",
    description: "Fast refrigerator & freezer cooling maintenance for local businesses all over Kakinada.",
  },
] as const;

export const SUPPORTED_BRANDS = [
  "LG",
  "Samsung",
  "Whirlpool",
  "Godrej",
  "Haier",
  "Bosch",
  "Voltas Beko",
  "Panasonic",
  "Hitachi",
  "Kelvinator",
] as const;

export type SupportedBrand = (typeof SUPPORTED_BRANDS)[number];

export interface FAQItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FAQItem[] = [
  {
    question: "How does pricing work for a doorstep fridge checkup in Kakinada?",
    answer:
      "You can discuss pricing directly with our technician on Call or WhatsApp before booking, and again after our multi-point doorstep inspection of cooling performance, compressor relay/OLP, thermostat, inverter PCB, defrost system, fan motor, and door gasket. No repair begins without your upfront approval.",
  },
  {
    question: "Which areas do your doorstep fridge mechanics cover in Kakinada?",
    answer:
      "We cover all over Kakinada—including every city neighborhood, residential colony, apartment complex, and surrounding area—with 60-minute doorstep technician arrival.",
  },
  {
    question: "Do you repair both Inverter and Non-Inverter Double Door refrigerators?",
    answer:
      "Yes. Our technicians carry digital clamp meters, R600a/R134a gauges, and PCB diagnostic tools to service both conventional frost-free double door refrigerators (heater, bimetal, timer) and modern variable-speed inverter double door models.",
  },
  {
    question: "How do I get an estimate for spare parts and gas charging?",
    answer:
      "Contact us directly via Call or WhatsApp to discuss your fridge issue, or book a doorstep checkup. Once our engineer inspects the refrigerator, we share the exact spare part or R134a/R600a gas charging quote directly with you before starting work.",
  },
  {
    question: "Can most refrigerator faults be repaired on the same day?",
    answer:
      "Yes. Our technicians carry relays, overload protectors, thermostats, defrost heaters, bimetal sensors, fan motors, and refrigerant tools in their service kits so most cooling issues are resolved on the same day.",
  },
  {
    question: "My double door fridge freezer is cold, but the bottom section is not cooling. Can you fix it same-day?",
    answer:
      "Yes, this is one of the most frequent issues in Kakinada's humid coastal weather. It is typically caused by a faulty defrost heater, bimetal thermal fuse, defrost timer, blocked air duct, or evaporator fan motor. We carry these parts in our service kits for same-day repair.",
  },
  {
    question: "Can you refill R134a or R600a fridge gas at my home in Kakinada?",
    answer:
      "Yes. Our mobile fridge service vans carry nitrogen flushing equipment, vacuum pumps, brazing kits, filter dryers, and genuine R134a and R600a refrigerants to fix leaks and recharge gas right at your doorstep.",
  },
  {
    question: "Which refrigerator brands do you service in Kakinada?",
    answer:
      "We repair all major Indian and international refrigerator brands including LG, Samsung, Whirlpool, Godrej, Haier, Bosch, Voltas Beko, Panasonic, Hitachi, and Kelvinator across Single Door, Double Door, and Side-by-Side models.",
  },
];
