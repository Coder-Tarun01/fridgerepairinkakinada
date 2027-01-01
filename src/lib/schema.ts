import { SITE_CONFIG } from "@/config/site";
import { FAQItem } from "@/data/kakinada";
import { SERVICE_CATALOG, ServiceCatalogItem } from "@/data/services";
import type { BlogCoverImage } from "@/lib/blog-shared";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.fullBrandLabel,
    alternateName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
    logo: {
      "@type": "ImageObject",
      url: SITE_CONFIG.logoUrl,
      width: 1536,
      height: 1024,
    },
    image: `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage.url}`,
    description: SITE_CONFIG.disclosureLong,
    telephone: SITE_CONFIG.schemaTelephone,
    areaServed: {
      "@type": "City",
      name: SITE_CONFIG.city,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.schemaTelephone,
      contactType: "customer service",
      areaServed: {
        "@type": "City",
        name: SITE_CONFIG.city,
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kakinada Fridge Service & Checkup Requests",
      itemListElement: SERVICE_CATALOG.map((service) => ({
        "@type": "Offer",
        url: `${SITE_CONFIG.domain}${service.href}`,
        description:
          "Request an independent local technician; confirm availability and charges directly.",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.scope,
          image: `${SITE_CONFIG.domain}${service.image}`,
          areaServed: {
            "@type": "City",
            name: SITE_CONFIG.city,
          },
          provider: {
            "@id": `${SITE_CONFIG.domain}/#organization`,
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
      name: SITE_CONFIG.city,
    },
    provider: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.domain}/#organization`,
      name: SITE_CONFIG.fullBrandLabel,
      telephone: SITE_CONFIG.schemaTelephone,
      url: SITE_CONFIG.domain,
      logo: SITE_CONFIG.logoUrl,
    },
    offers: items.map((item) => ({
      "@type": "Offer",
      name: item.title,
      description:
        "Confirm availability, inspection charges, parts, and any warranty directly with the assigned independent technician.",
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
    coverImage?: BlogCoverImage;
  },
  path: string
) {
  const imageUrl = post.coverImage
    ? post.coverImage.src.startsWith("http")
      ? post.coverImage.src
      : `${SITE_CONFIG.domain}${post.coverImage.src}`
    : `${SITE_CONFIG.domain}${SITE_CONFIG.ogImage.url}`;

  const datePublished = post.date;
  const dateModified =
    post.updatedAt && new Date(post.updatedAt) >= new Date(post.date)
      ? post.updatedAt
      : post.date;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished,
    dateModified,
    articleSection: post.category,
    image: imageUrl,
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
      name: SITE_CONFIG.fullBrandLabel,
      url: SITE_CONFIG.domain,
      logo: {
        "@type": "ImageObject",
        url: SITE_CONFIG.logoUrl,
      },
    },
  };
}
