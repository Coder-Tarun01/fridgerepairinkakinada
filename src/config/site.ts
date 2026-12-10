export const SITE_CONFIG = {
  brandName: "Kakinada Fridge Care",
  shortName: "Kakinada Fridge Care",
  domain: "https://fridgerepairinkakinada.taruninti.in",
  logoPath: "/my logo.png",
  logoUrl: "https://fridgerepairinkakinada.taruninti.in/my%20logo.png",
  ogImage: {
    url: "/my%20logo.png",
    width: 1536,
    height: 1024,
    alt: "Kakinada Fridge Care logo",
  },
  displayPhone: "+91 98481 51735",
  telLink: "tel:+919848151735",
  schemaTelephone: "+91-9848151735",
  whatsappNumber: "919848151735",
  pricingLabel: "Discuss Directly",
  ratingValue: "4.9",
  reviewCountLabel: "328.8k+ Verified Reviews",
  reviewCountNumeric: 328800,
  serviceHours: "Mon - Sun: 7:00 AM - 10:00 PM",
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
  const locationPart =
    trimmed.length > 0 && trimmed.toLowerCase() !== "all over kakinada"
      ? ` in ${trimmed}`
      : " (All Over Kakinada)";
  return `Hello ${SITE_CONFIG.brandName}, I would like to discuss directly and book the ${serviceName}${locationPart}. Please share the earliest 60-minute technician slot.`;
}
