import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { getAllPosts } from "@/lib/blog";

const UPDATED_AT = new Date("2027-01-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getAllPosts().map((post) => {
    const published = new Date(post.date);
    const modified = post.updatedAt ? new Date(post.updatedAt) : published;
    return {
      url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
      lastModified: modified >= published ? modified : published,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };
  });

  return [
    {
      url: SITE_CONFIG.domain,
      lastModified: UPDATED_AT,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.domain}/side-by-side-refrigerator-repair-kakinada`,
      lastModified: UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.domain}/single-door-fridge-repair-kakinada`,
      lastModified: UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.domain}/double-door-fridge-repair-kakinada`,
      lastModified: UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.domain}/blog`,
      lastModified: blogPosts[0]?.lastModified ?? UPDATED_AT,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.domain}/contact`,
      lastModified: UPDATED_AT,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.domain}/service-disclosure`,
      lastModified: UPDATED_AT,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...blogPosts,
  ];
}
