import {
  handleApiError,
  jsonResponse,
  publishBlogPost,
  requireAdmin,
  validatePostBody,
} from "@/lib/blog-api";
import { isValidSlug, parseBlogMarkdown } from "@/lib/blog-shared";
import {
  getGitHubConfig,
  getRepoFile,
  listRepoMarkdownFiles,
} from "@/lib/github";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const config = getGitHubConfig();
    const entries = await listRepoMarkdownFiles(config);

    const posts = await Promise.all(
      entries
        .map((entry) => ({
          entry,
          slug: entry.name.slice(0, -3).toLowerCase(),
        }))
        .filter(({ slug }) => isValidSlug(slug))
        .map(async ({ entry, slug }) => {
          const file = await getRepoFile(config, entry.path);
          if (!file) return null;
          const parsed = parseBlogMarkdown(file.content, slug);
          return {
            slug,
            title: parsed.title,
            date: parsed.date,
            updatedAt: parsed.updatedAt ?? null,
            category: parsed.category,
            author: parsed.author,
            excerpt: parsed.excerpt,
            readingTimeMinutes: parsed.readingTimeMinutes,
            sha: file.sha,
            path: entry.path,
            fileUrl: file.fileUrl,
          };
        })
    );

    const sorted = posts
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return jsonResponse({
      posts: sorted,
      repo: `${config.owner}/${config.repo}`,
      branch: config.branch,
      contentDir: config.contentDir,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON payload." }, 400);
  }

  const validated = validatePostBody(body);
  if (!validated.ok) {
    return jsonResponse({ error: validated.error }, 400);
  }

  try {
    return await publishBlogPost(validated.data, "create");
  } catch (error) {
    return handleApiError(error);
  }
}
