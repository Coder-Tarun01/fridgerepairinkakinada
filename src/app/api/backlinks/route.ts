import { handleApiError, jsonResponse, requireAdmin } from "@/lib/blog-api";
import {
  BACKLINKS_FILE_PATH,
  validateBacklinksList,
  type BacklinkItem,
} from "@/lib/backlinks-shared";
import { getGitHubConfig, getRepoFile, upsertRepoFile } from "@/lib/github";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseBacklinksJson(content: string): BacklinkItem[] {
  const parsed = JSON.parse(content) as unknown;
  const validated = validateBacklinksList(parsed);
  if (!validated.ok) {
    throw new Error(validated.error);
  }
  return validated.data;
}

export async function GET(request: Request) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const config = getGitHubConfig();
    const file = await getRepoFile(config, BACKLINKS_FILE_PATH);

    if (!file) {
      return jsonResponse({
        backlinks: [],
        sha: null,
        path: BACKLINKS_FILE_PATH,
        repo: `${config.owner}/${config.repo}`,
        branch: config.branch,
        fileUrl: null,
      });
    }

    let backlinks: BacklinkItem[];
    try {
      backlinks = parseBacklinksJson(file.content);
    } catch (parseError) {
      return jsonResponse(
        {
          error: `Existing ${BACKLINKS_FILE_PATH} could not be parsed: ${
            parseError instanceof Error ? parseError.message : "invalid JSON"
          }`,
        },
        500
      );
    }

    return jsonResponse({
      backlinks,
      sha: file.sha,
      path: BACKLINKS_FILE_PATH,
      repo: `${config.owner}/${config.repo}`,
      branch: config.branch,
      fileUrl: file.fileUrl,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON payload." }, 400);
  }

  if (!body || typeof body !== "object") {
    return jsonResponse({ error: "Request body must be a JSON object." }, 400);
  }

  const record = body as Record<string, unknown>;
  const validated = validateBacklinksList(record.backlinks);
  if (!validated.ok) {
    return jsonResponse({ error: validated.error }, 400);
  }

  const expectedSha =
    typeof record.expectedSha === "string" && record.expectedSha.trim().length > 0
      ? record.expectedSha.trim()
      : undefined;

  try {
    const config = getGitHubConfig();
    const existing = await getRepoFile(config, BACKLINKS_FILE_PATH);

    if (expectedSha && existing && expectedSha !== existing.sha) {
      return jsonResponse(
        {
          error:
            "Backlinks were modified on GitHub since you opened them. Refresh and try saving again.",
        },
        409
      );
    }

    const formattedJson = `${JSON.stringify(validated.data, null, 2)}\n`;
    const result = await upsertRepoFile(config, {
      path: BACKLINKS_FILE_PATH,
      content: formattedJson,
      message: "chore: update footer partner backlinks",
      sha: expectedSha ?? existing?.sha,
    });

    return jsonResponse({
      status: "ok",
      backlinks: validated.data,
      sha: result.sha,
      path: result.path,
      branch: config.branch,
      fileUrl: result.fileUrl,
      commitSha: result.commitSha,
      commitUrl: result.commitUrl,
      message:
        "Footer backlinks updated on GitHub. Vercel will automatically rebuild and redeploy.",
    });
  } catch (error) {
    return handleApiError(error);
  }
}
