export const SERVICE_COVERAGE_LABEL = "Kakinada";

export const COVERAGE_SEGMENTS = [
  {
    title: "Homes & Apartments",
    description:
      "Request a local fridge technician in Kakinada for single-door, double-door, or side-by-side refrigerator repair and maintenance.",
  },
  {
    title: "Independent Houses",
    description:
      "Coordinate doorstep refrigerator service in Kakinada via WhatsApp or call. Confirm technician availability for your exact locality.",
  },
  {
    title: "Hostels, PGs & Offices",
    description:
      "Inquire about fridge service in Kakinada for shared kitchens, student accommodation, and workplace refrigerators.",
  },
  {
    title: "Small Shops & Eateries",
    description:
      "Ask about independent technician availability for routine cooling checks and refrigerator maintenance in Kakinada.",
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
    question: "How does Inti Tarun Services (Kakinada Fridge Care) work?",
    answer:
      "Inti Tarun Services is an online service coordinator with no physical shop in Kakinada. When you send a request on WhatsApp or call +91 98481 51735, we share your request details with an independent local refrigerator technician who can discuss availability and visit options directly with you.",
  },
  {
    question: "Do you have a physical repair shop in Kakinada?",
    answer:
      "No. We operate strictly as an online coordination website with no physical storefront or walk-in service center. All inspections and repairs are handled at your home by independent local technicians.",
  },
  {
    question: "How do I confirm inspection charges, repair costs, parts, and warranty?",
    answer:
      "Availability, inspection/visit charges, repair estimates, spare parts pricing, sourcing, and any warranty terms are confirmed directly with the assigned independent technician before work begins. No online payment or booking commitment is taken on this website.",
  },
  {
    question: "How does the WhatsApp request process work?",
    answer:
      "Select your refrigerator issue or type in the request card and tap 'Send Request on WhatsApp'. Your device opens WhatsApp with a prefilled message addressed to +91 98481 51735. You must send that message in WhatsApp to start the inquiry—clicking the button on the website does not automatically submit or confirm a booking.",
  },
  {
    question: "Which refrigerator types can I request service for in Kakinada?",
    answer:
      "You can request refrigerator repair and refrigerator maintenance in Kakinada for single-door direct-cool models, double-door frost-free models (non-inverter and inverter), and side-by-side refrigerators.",
  },
  {
    question: "Which refrigerator brands can I ask about?",
    answer:
      "You can send inquiries for major brands including LG, Samsung, Whirlpool, Godrej, Haier, Bosch, Voltas Beko, Panasonic, Hitachi, and Kelvinator. Technician familiarity and part availability for your exact model should be confirmed directly before the visit.",
  },
  {
    question: "My freezer is cold, but the lower fridge section is warm. What should I check first?",
    answer:
      "Before requesting a fridge technician in Kakinada, check temperature settings, food blocking air vents, and door closure. If cooling does not return safely, share your brand, model, and symptoms when requesting an inspection.",
  },
  {
    question: "What details should I include when requesting a fridge technician in Kakinada?",
    answer:
      "Share your area or landmark in Kakinada, refrigerator type (single-door, double-door, inverter, or side-by-side), brand/model if known, and the symptom (not cooling, water leak, excessive ice, noise, hot side walls, or bad smell). Do not share sensitive personal information.",
  },
];
