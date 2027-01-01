import fs from "node:fs";
import path from "node:path";
import {
  type BlogPost,
  type BlogPostSummary,
  isValidSlug,
  parseBlogMarkdown,
} from "@/lib/blog-shared";

export {
  DEFAULT_BLOG_AUTHOR,
  DEFAULT_BLOG_CATEGORY,
  deriveExcerpt,
  estimateReadingTime,
  extractCoverImage,
  formatBlogDate,
  isValidSlug,
  parseBlogMarkdown,
  serializeBlogMarkdown,
  slugifyTitle,
} from "@/lib/blog-shared";
export type { BlogCoverImage, BlogFrontmatter, BlogPost, BlogPostSummary, BlogPostPayload } from "@/lib/blog-shared";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export function getBlogContentDir(): string {
  return "content/blog";
}

export function getAllPosts(): BlogPostSummary[] {
  if (!fs.existsSync(CONTENT_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name);

  const posts: BlogPostSummary[] = [];

  for (const filename of files) {
    const fileSlug = filename.slice(0, -3).toLowerCase();
    if (!isValidSlug(fileSlug)) continue;

    const fullPath = path.join(CONTENT_DIR, filename);
    const raw = fs.readFileSync(fullPath, "utf8");
    const parsed = parseBlogMarkdown(raw, fileSlug);

    posts.push({
      title: parsed.title,
      slug: fileSlug,
      date: parsed.date,
      ...(parsed.updatedAt ? { updatedAt: parsed.updatedAt } : {}),
      excerpt: parsed.excerpt,
      category: parsed.category,
      author: parsed.author,
      readingTimeMinutes: parsed.readingTimeMinutes,
      ...(parsed.coverImage ? { coverImage: parsed.coverImage } : {}),
    });
  }

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export function getPostBySlug(slug: string): BlogPost | null {
  const normalizedSlug = slug.trim().toLowerCase();
  if (!isValidSlug(normalizedSlug)) {
    return null;
  }

  const fullPath = path.join(CONTENT_DIR, `${normalizedSlug}.md`);
  if (!fullPath.startsWith(CONTENT_DIR + path.sep)) {
    return null;
  }
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const raw = fs.readFileSync(fullPath, "utf8");
  const parsed = parseBlogMarkdown(raw, normalizedSlug);
  return {
    ...parsed,
    slug: normalizedSlug,
  };
}
