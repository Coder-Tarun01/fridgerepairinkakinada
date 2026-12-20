import { SITE_CONFIG } from "@/config/site";
import { FAQItem } from "@/data/kakinada";
import { SERVICE_CATALOG, ServiceCatalogItem } from "@/data/services";

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_CONFIG.domain}/#business`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    logo: {
      "@type": "ImageObject",
      url: SITE_CONFIG.logoUrl,
      width: 1536,
      height: 1024,
    },
    image: SITE_CONFIG.logoUrl,
    telephone: SITE_CONFIG.schemaTelephone,
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Card",
    openingHours: "Mo-Su 07:00-22:00",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kakinada",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Kakinada",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE_CONFIG.ratingValue,
      reviewCount: SITE_CONFIG.reviewCountNumeric,
      bestRating: "5",
      worstRating: "1",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kakinada Fridge Repair & Checkup Catalog",
      itemListElement: SERVICE_CATALOG.map((service) => ({
        "@type": "Offer",
        url: `${SITE_CONFIG.domain}${service.href}`,
        description: "Discuss directly for doorstep inspection and repair quote",
        availability: "https://schema.org/InStock",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.scope,
          image: `${SITE_CONFIG.domain}${service.image}`,
          areaServed: "Kakinada",
          provider: {
            "@id": `${SITE_CONFIG.domain}/#business`,
          },
        },
      })),
    },
  };
}

export function buildFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServicePageSchema(
  service: ServiceCatalogItem | ServiceCatalogItem[],
  pagePath: string,
  pageTitle: string,
  pageDescription: string
) {
  const items = Array.isArray(service) ? service : [service];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pageTitle,
    description: pageDescription,
    url: `${SITE_CONFIG.domain}${pagePath}`,
    image: `${SITE_CONFIG.domain}${items[0].image}`,
    serviceType: items.map((item) => item.title).join(", "),
    areaServed: {
      "@type": "City",
      name: "Kakinada",
    },
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.schemaTelephone,
      url: SITE_CONFIG.domain,
      logo: SITE_CONFIG.logoUrl,
    },
    offers: items.map((item) => ({
      "@type": "Offer",
      name: item.title,
      description: "Discuss directly for doorstep inspection and repair quote",
      availability: "https://schema.org/InStock",
      url: `${SITE_CONFIG.domain}${pagePath}`,
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildBlogPostSchema(
  post: {
    title: string;
    excerpt: string;
    author: string;
    date: string;
    updatedAt?: string;
    category: string;
  },
  path: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    articleSection: post.category,
    image: SITE_CONFIG.logoUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}${path}`,
    },
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      logo: {
        "@type": "ImageObject",
        url: SITE_CONFIG.logoUrl,
      },
    },
  };
}
