import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import {
  DEFAULT_BLOG_AUTHOR,
  DEFAULT_BLOG_CATEGORY,
  MAX_CONTENT_LENGTH,
  MAX_EXCERPT_LENGTH,
  MAX_TITLE_LENGTH,
  isValidDateString,
  isValidSlug,
  parseBlogMarkdown,
  serializeBlogMarkdown,
  slugifyTitle,
} from "@/lib/blog-shared";
import {
  GitHubApiError,
  buildRepoPostPath,
  getGitHubConfig,
  getRepoFile,
  upsertRepoFile,
} from "@/lib/github";

export const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export function jsonResponse(body: unknown, status = 200): NextResponse {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

export function requireAdmin(request: Request): NextResponse | null {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) {
    return jsonResponse({ error: auth.error ?? "Unauthorized" }, auth.status ?? 401);
  }
  return null;
}

export function handleApiError(error: unknown): NextResponse {
  if (error instanceof GitHubApiError) {
    return jsonResponse({ error: error.message }, error.status);
  }
  console.error("[blog-api] Unexpected error:", error instanceof Error ? error.message : "unknown");
  return jsonResponse({ error: "An unexpected server error occurred." }, 500);
}

interface ParsedBody {
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category: string;
  author: string;
  date?: string;
  expectedSha?: string;
}

export function validatePostBody(
  raw: unknown,
  forcedSlug?: string
): { ok: true; data: ParsedBody } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Request body must be a JSON object." };
  }

  const record = raw as Record<string, unknown>;
  const title = typeof record.title === "string" ? record.title.trim() : "";
  const content = typeof record.content === "string" ? record.content.trim() : "";
  const rawSlug =
    forcedSlug !== undefined
      ? forcedSlug.trim().toLowerCase()
      : typeof record.slug === "string"
        ? record.slug.trim().toLowerCase()
        : slugifyTitle(title);

  if (!title) {
    return { ok: false, error: "Title is required." };
  }
  if (title.length > MAX_TITLE_LENGTH) {
    return {
      ok: false,
      error: `Title must be ${MAX_TITLE_LENGTH} characters or fewer.`,
    };
  }

  if (!rawSlug || !isValidSlug(rawSlug)) {
    return {
      ok: false,
      error:
        "Slug must contain only lowercase letters, numbers, and single hyphens (for example: fridge-cooling-tips).",
    };
  }

  if (!content) {
    return { ok: false, error: "Markdown content is required." };
  }
  if (content.length > MAX_CONTENT_LENGTH) {
    return {
      ok: false,
      error: `Content exceeds the ${MAX_CONTENT_LENGTH.toLocaleString("en-US")} character limit.`,
    };
  }

  const excerpt =
    typeof record.excerpt === "string" ? record.excerpt.trim() : undefined;
  if (excerpt && excerpt.length > MAX_EXCERPT_LENGTH) {
    return {
      ok: false,
      error: `Excerpt must be ${MAX_EXCERPT_LENGTH} characters or fewer.`,
    };
  }

  const category =
    (typeof record.category === "string" ? record.category.trim() : "") ||
    DEFAULT_BLOG_CATEGORY;
  if (category.length > 60) {
    return { ok: false, error: "Category must be 60 characters or fewer." };
  }

  const author =
    (typeof record.author === "string" ? record.author.trim() : "") ||
    DEFAULT_BLOG_AUTHOR;
  if (author.length > 80) {
    return { ok: false, error: "Author must be 80 characters or fewer." };
  }

  const rawDate = typeof record.date === "string" ? record.date.trim() : "";
  if (rawDate && !isValidDateString(rawDate)) {
    return {
      ok: false,
      error: "Published date must be a valid date (YYYY-MM-DD).",
    };
  }
  const date = rawDate || undefined;
  const expectedSha =
    typeof record.expectedSha === "string" && record.expectedSha.trim().length > 0
      ? record.expectedSha.trim()
      : undefined;

  return {
    ok: true,
    data: {
      title,
      slug: rawSlug,
      content,
      excerpt,
      category,
      author,
      date,
      expectedSha,
    },
  };
}

export async function publishBlogPost(
  data: ParsedBody,
  mode: "create" | "upsert"
): Promise<NextResponse> {
  const config = getGitHubConfig();
  const repoPath = buildRepoPostPath(config, data.slug);

  const existing = await getRepoFile(config, repoPath);

  if (mode === "create" && existing && !data.expectedSha) {
    return jsonResponse(
      {
        error: `A post with slug "${data.slug}" already exists. Open it from the post list to update it, or choose a different slug.`,
      },
      409
    );
  }

  const targetSha = data.expectedSha ?? existing?.sha;
  let originalDate = data.date;
  let updatedAt: string | undefined;

  if (existing) {
    const existingParsed = parseBlogMarkdown(existing.content, data.slug);
    originalDate = data.date || existingParsed.date;
    updatedAt = new Date().toISOString();
  }

  const markdown = serializeBlogMarkdown({
    title: data.title,
    slug: data.slug,
    content: data.content,
    excerpt: data.excerpt,
    category: data.category,
    author: data.author,
    date: originalDate,
    updatedAt,
  });

  const actionLabel = existing ? "update" : "publish";
  const safeTitleForCommit = data.title.replace(/[\r\n]+/g, " ").slice(0, 80);
  const commitMessage = `blog: ${actionLabel} "${safeTitleForCommit}"`;

  const result = await upsertRepoFile(config, {
    path: repoPath,
    content: markdown,
    message: commitMessage,
    sha: targetSha,
  });

  const finalAction: "created" | "updated" = existing ? "updated" : "created";

  return jsonResponse(
    {
      status: "ok",
      action: finalAction,
      slug: data.slug,
      path: result.path,
      branch: config.branch,
      sha: result.sha,
      fileUrl: result.fileUrl,
      commitSha: result.commitSha,
      commitUrl: result.commitUrl,
      message:
        finalAction === "created"
          ? "Post committed to GitHub. Vercel will automatically rebuild and deploy the site."
          : "Post updated on GitHub. Vercel will automatically rebuild and redeploy the site.",
    },
    finalAction === "created" ? 201 : 200
  );
}
