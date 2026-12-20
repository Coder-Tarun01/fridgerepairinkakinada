import {
  handleApiError,
  jsonResponse,
  publishBlogPost,
  requireAdmin,
  validatePostBody,
} from "@/lib/blog-api";
import { isValidSlug, parseBlogMarkdown } from "@/lib/blog-shared";
import {
  buildRepoPostPath,
  deleteRepoFile,
  getGitHubConfig,
  getRepoFile,
} from "@/lib/github";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  const { slug: rawSlug } = await context.params;
  const slug = rawSlug.trim().toLowerCase();
  if (!isValidSlug(slug)) {
    return jsonResponse({ error: "Invalid blog post slug." }, 400);
  }

  try {
    const config = getGitHubConfig();
    const repoPath = buildRepoPostPath(config, slug);
    const file = await getRepoFile(config, repoPath);

    if (!file) {
      return jsonResponse({ error: "Post not found in repository." }, 404);
    }

    const parsed = parseBlogMarkdown(file.content, slug);
    return jsonResponse({
      post: {
        ...parsed,
        slug,
        sha: file.sha,
        path: repoPath,
        fileUrl: file.fileUrl,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  const { slug: rawSlug } = await context.params;
  const slug = rawSlug.trim().toLowerCase();
  if (!isValidSlug(slug)) {
    return jsonResponse({ error: "Invalid blog post slug." }, 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON payload." }, 400);
  }

  const validated = validatePostBody(body, slug);
  if (!validated.ok) {
    return jsonResponse({ error: validated.error }, 400);
  }

  try {
    return await publishBlogPost(validated.data, "upsert");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  const { slug: rawSlug } = await context.params;
  const slug = rawSlug.trim().toLowerCase();
  if (!isValidSlug(slug)) {
    return jsonResponse({ error: "Invalid blog post slug." }, 400);
  }

  const url = new URL(request.url);
  let expectedSha = url.searchParams.get("sha")?.trim() || undefined;

  if (!expectedSha) {
    try {
      const text = await request.text();
      if (text.trim().length > 0) {
        const parsed = JSON.parse(text) as { expectedSha?: unknown; sha?: unknown };
        const candidate = parsed.expectedSha ?? parsed.sha;
        if (typeof candidate === "string" && candidate.trim().length > 0) {
          expectedSha = candidate.trim();
        }
      }
    } catch {
      return jsonResponse({ error: "Invalid JSON payload." }, 400);
    }
  }

  try {
    const config = getGitHubConfig();
    const repoPath = buildRepoPostPath(config, slug);
    const existing = await getRepoFile(config, repoPath);

    if (!existing) {
      return jsonResponse({ error: "Post not found in repository." }, 404);
    }

    if (expectedSha && expectedSha !== existing.sha) {
      return jsonResponse(
        {
          error:
            "This post was modified on GitHub since you opened it. Refresh the post list and try deleting again.",
        },
        409
      );
    }

    const parsedPost = parseBlogMarkdown(existing.content, slug);
    const safeTitle = parsedPost.title.replace(/[\r\n]+/g, " ").slice(0, 80);
    const result = await deleteRepoFile(config, {
      path: repoPath,
      message: `blog: delete "${safeTitle}"`,
      sha: expectedSha ?? existing.sha,
    });

    return jsonResponse({
      status: "ok",
      action: "deleted",
      slug,
      path: result.path,
      branch: config.branch,
      commitSha: result.commitSha,
      commitUrl: result.commitUrl,
      message:
        "Post deleted from GitHub. Vercel will automatically rebuild and remove it from the live site.",
    });
  } catch (error) {
    return handleApiError(error);
  }
}
