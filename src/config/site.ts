export const SITE_CONFIG = {
  brandName: "Kakinada Fridge Care",
  shortName: "Kakinada Fridge Care",
  operatorName: "Inti Tarun Services",
  fullBrandLabel: "Inti Tarun Services (Kakinada Fridge Care)",
  domain: "https://fridgerepairinkakinada.taruninti.in",
  logoPath: "/my logo.png",
  logoUrl: "https://fridgerepairinkakinada.taruninti.in/my%20logo.png",
  ogImage: {
    url: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "Inti Tarun Services — Kakinada Fridge Care",
  },
  displayPhone: "+91 98481 51735",
  telLink: "tel:+919848151735",
  schemaTelephone: "+91-9848151735",
  whatsappNumber: "919848151735",
  pricingLabel: "Confirm with Technician",
  serviceHours: "Call or WhatsApp to confirm technician availability",
  disclosureShort:
    "Online service coordinator with no physical shop — connecting Kakinada residents with independent local technicians.",
  disclosureLong:
    "Inti Tarun Services (Kakinada Fridge Care) is an online service coordinator with no physical shop in Kakinada. We connect customers with independent local refrigerator technicians. Availability, inspection charges, repair estimates, spare parts, and any warranty must be confirmed directly with the assigned technician.",
  city: "Kakinada",
  state: "Andhra Pradesh",
  country: "IN",
  creditUrl: "https://taruninti.in",
  creditLabel: "taruninti.in",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceBookingMessage(serviceName: string, area?: string): string {
  const trimmed = area?.trim() ?? "";
  const normalized = trimmed.toLowerCase();
  const location =
    trimmed.length > 0 && normalized !== "all over kakinada" && normalized !== "kakinada"
      ? trimmed
      : "Kakinada";
  return `Hello ${SITE_CONFIG.fullBrandLabel}, I'd like to request a local fridge technician for ${serviceName} in ${location}. Please let me know availability and estimated inspection charges.`;
}
