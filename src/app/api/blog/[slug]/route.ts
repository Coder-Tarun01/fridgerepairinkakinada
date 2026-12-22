import {
  handleApiError,
  jsonResponse,
  publishBlogPost,
  requireAdmin,
  validatePostBody,
} from "@/lib/blog-api";
import {
  isValidSlug,
  parseBlogMarkdown,
  serializeBlogMarkdown,
} from "@/lib/blog-shared";
import {
  buildRepoPostPath,
  deleteRepoFile,
  getGitHubConfig,
  getRepoFile,
  upsertRepoFile,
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

  const rawRecord =
    body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const requestedNewSlug =
    typeof rawRecord.newSlug === "string"
      ? rawRecord.newSlug.trim().toLowerCase()
      : "";

  const validated = validatePostBody(body, slug);
  if (!validated.ok) {
    return jsonResponse({ error: validated.error }, 400);
  }

  if (requestedNewSlug && requestedNewSlug !== slug) {
    if (!isValidSlug(requestedNewSlug)) {
      return jsonResponse(
        {
          error:
            "New slug must contain only lowercase letters, numbers, and single hyphens.",
        },
        400
      );
    }

    try {
      const config = getGitHubConfig();
      const oldPath = buildRepoPostPath(config, slug);
      const newPath = buildRepoPostPath(config, requestedNewSlug);

      const oldFile = await getRepoFile(config, oldPath);
      if (!oldFile) {
        return jsonResponse(
          { error: "Original post not found in repository." },
          404
        );
      }

      if (
        validated.data.expectedSha &&
        validated.data.expectedSha !== oldFile.sha
      ) {
        return jsonResponse(
          {
            error:
              "This post was modified on GitHub since you opened it. Reload the post and try saving again.",
          },
          409
        );
      }

      const targetExisting = await getRepoFile(config, newPath);
      if (targetExisting) {
        return jsonResponse(
          {
            error: `A post with slug "${requestedNewSlug}" already exists. Choose a different slug.`,
          },
          409
        );
      }

      const existingParsed = parseBlogMarkdown(oldFile.content, slug);
      const markdown = serializeBlogMarkdown({
        title: validated.data.title,
        slug: requestedNewSlug,
        content: validated.data.content,
        excerpt: validated.data.excerpt,
        category: validated.data.category,
        author: validated.data.author,
        date: validated.data.date || existingParsed.date,
        updatedAt: new Date().toISOString(),
      });

      const safeTitle = validated.data.title.replace(/[\r\n]+/g, " ").slice(0, 80);
      const created = await upsertRepoFile(config, {
        path: newPath,
        content: markdown,
        message: `blog: rename "${slug}" to "${requestedNewSlug}" ("${safeTitle}")`,
      });

      try {
        await deleteRepoFile(config, {
          path: oldPath,
          message: `blog: remove old slug "${slug}" after rename to "${requestedNewSlug}"`,
          sha: oldFile.sha,
        });
      } catch (deleteError) {
        console.error(
          "[blog-api] Renamed post created, failed deleting old file:",
          deleteError instanceof Error ? deleteError.message : "unknown"
        );
        return jsonResponse(
          {
            error: `Created "${requestedNewSlug}.md", but failed to remove old "${slug}.md" from GitHub. Please delete "${slug}.md" manually from the post list.`,
          },
          502
        );
      }

      return jsonResponse({
        status: "ok",
        action: "updated",
        renamedFrom: slug,
        slug: requestedNewSlug,
        path: created.path,
        branch: config.branch,
        sha: created.sha,
        fileUrl: created.fileUrl,
        commitSha: created.commitSha,
        commitUrl: created.commitUrl,
        message: `Post renamed from "${slug}" to "${requestedNewSlug}" and updated on GitHub. Vercel will automatically rebuild and redeploy.`,
      });
    } catch (error) {
      return handleApiError(error);
    }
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
