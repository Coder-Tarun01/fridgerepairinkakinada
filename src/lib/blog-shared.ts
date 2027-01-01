export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_SLUG_LENGTH = 100;
export const MAX_TITLE_LENGTH = 160;
export const MAX_EXCERPT_LENGTH = 320;
export const MAX_CONTENT_LENGTH = 200_000;
export const DEFAULT_BLOG_CATEGORY = "Fridge Repair Tips";
export const DEFAULT_BLOG_AUTHOR = "Kakinada Fridge Care";

export interface BlogCoverImage {
  src: string;
  alt: string;
}

export interface BlogFrontmatter {
  title: string;
  slug: string;
  date: string;
  updatedAt?: string;
  excerpt: string;
  category: string;
  author: string;
}

export interface BlogPostSummary extends BlogFrontmatter {
  readingTimeMinutes: number;
  coverImage?: BlogCoverImage;
}

export interface BlogPost extends BlogPostSummary {
  content: string;
}

export function extractCoverImage(content: string): BlogCoverImage | undefined {
  const match = content.match(/!\[([^\]]*)\]\((\/[^)\s]+|https?:\/\/[^)\s]+)\)/);
  if (!match) return undefined;
  const src = match[2].trim();
  if (/\.(mp4|webm|mov|ogg)(\?|$)/i.test(src)) return undefined;
  return {
    src,
    alt: match[1].trim(),
  };
}

export interface BlogPostPayload {
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category?: string;
  author?: string;
  date?: string;
  expectedSha?: string;
}

export function slugifyTitle(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_SLUG_LENGTH)
    .replace(/-+$/g, "");
}

export function isValidSlug(slug: string): boolean {
  return (
    slug.length > 0 &&
    slug.length <= MAX_SLUG_LENGTH &&
    SLUG_PATTERN.test(slug)
  );
}

export function estimateReadingTime(content: string): number {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_>`~\-\[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function deriveExcerpt(content: string, maxLength = 155): string {
  const plain = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~`>]+/g, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= maxLength) {
    return plain;
  }

  const sliced = plain.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cleanCut = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cleanCut.trim()}…`;
}

export function formatBlogDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function isValidDateString(input: string): boolean {
  const trimmed = input.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const parsed = new Date(`${trimmed}T00:00:00.000Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === trimmed;
  }
  const parsed = new Date(trimmed);
  return !Number.isNaN(parsed.getTime());
}

export function toDateInputValue(isoDate?: string): string {
  if (isoDate) {
    const trimmed = isoDate.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed) && isValidDateString(trimmed)) {
      return trimmed;
    }
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  return new Date().toISOString().slice(0, 10);
}

export function normalizeIsoDate(input?: string): string {
  if (input) {
    const trimmed = input.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      return `${trimmed}T00:00:00.000Z`;
    }
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }
  return new Date().toISOString();
}

export function parseBlogMarkdown(
  raw: string,
  fallbackSlug: string
): BlogPost {
  const normalized = raw.replace(/\r\n/g, "\n");
  const fmMatch = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  const meta: Record<string, string> = {};
  let body = normalized.trim();

  if (fmMatch) {
    const fmBlock = fmMatch[1];
    body = fmMatch[2].trim();

    for (const line of fmBlock.split("\n")) {
      const trimmedLine = line.trim();
      if (!trimmedLine || trimmedLine.startsWith("#")) continue;

      const colonIndex = trimmedLine.indexOf(":");
      if (colonIndex <= 0) continue;

      const key = trimmedLine.slice(0, colonIndex).trim();
      const rawValue = trimmedLine.slice(colonIndex + 1).trim();
      meta[key] = unquoteYamlScalar(rawValue);
    }
  }

  const slug =
    meta.slug && isValidSlug(meta.slug) ? meta.slug : fallbackSlug;
  const title = meta.title?.trim() || slugToTitle(slug);
  const date = normalizeIsoDate(meta.date);
  const updatedAt = meta.updatedAt ? normalizeIsoDate(meta.updatedAt) : undefined;
  const category = meta.category?.trim() || DEFAULT_BLOG_CATEGORY;
  const author = meta.author?.trim() || DEFAULT_BLOG_AUTHOR;
  const excerpt = meta.excerpt?.trim() || deriveExcerpt(body);

  const coverImage = extractCoverImage(body);

  return {
    title,
    slug,
    date,
    ...(updatedAt ? { updatedAt } : {}),
    excerpt,
    category,
    author,
    content: body,
    readingTimeMinutes: estimateReadingTime(body),
    ...(coverImage ? { coverImage } : {}),
  };
}

export function serializeBlogMarkdown(input: {
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category?: string;
  author?: string;
  date?: string;
  updatedAt?: string;
}): string {
  const cleanTitle = input.title.replace(/\s+/g, " ").trim();
  const cleanSlug = input.slug.trim().toLowerCase();
  const cleanBody = input.content.replace(/\r\n/g, "\n").trim();
  const cleanCategory =
    (input.category ?? DEFAULT_BLOG_CATEGORY).replace(/\s+/g, " ").trim() ||
    DEFAULT_BLOG_CATEGORY;
  const cleanAuthor =
    (input.author ?? DEFAULT_BLOG_AUTHOR).replace(/\s+/g, " ").trim() ||
    DEFAULT_BLOG_AUTHOR;
  const cleanExcerpt =
    (input.excerpt ?? "").replace(/\s+/g, " ").trim() ||
    deriveExcerpt(cleanBody);
  const cleanDate = normalizeIsoDate(input.date);

  const lines = [
    "---",
    `title: ${JSON.stringify(cleanTitle)}`,
    `slug: ${JSON.stringify(cleanSlug)}`,
    `date: ${JSON.stringify(cleanDate)}`,
    ...(input.updatedAt
      ? [`updatedAt: ${JSON.stringify(normalizeIsoDate(input.updatedAt))}`]
      : []),
    `excerpt: ${JSON.stringify(cleanExcerpt)}`,
    `category: ${JSON.stringify(cleanCategory)}`,
    `author: ${JSON.stringify(cleanAuthor)}`,
    "---",
    "",
    cleanBody,
    "",
  ];

  return lines.join("\n");
}

function unquoteYamlScalar(value: string): string {
  if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
    try {
      return String(JSON.parse(value));
    } catch {
      return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    }
  }
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value;
}

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
