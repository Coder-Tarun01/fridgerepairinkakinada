if (typeof window !== "undefined") {
  throw new Error("github.ts is server-only and must never be imported in the browser.");
}

const GITHUB_API_BASE = "https://api.github.com";
const GITHUB_API_VERSION = "2022-11-28";
const DEFAULT_BRANCH = "main";
const DEFAULT_CONTENT_DIR = "content/blog";
const OWNER_REPO_PATTERN = /^[A-Za-z0-9_.-]+$/;
const SAFE_PATH_SEGMENT_PATTERN = /^[A-Za-z0-9_.-]+$/;

export interface GitHubConfig {
  token: string;
  owner: string;
  repo: string;
  branch: string;
  contentDir: string;
}

export class GitHubApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "GitHubApiError";
    this.status = status;
  }
}

export interface GitHubContentEntry {
  name: string;
  path: string;
  sha: string;
  size?: number;
  type: "file" | "dir" | string;
  html_url?: string;
}

export interface GitHubFileResponse {
  name: string;
  path: string;
  sha: string;
  content: string;
  encoding?: string;
  html_url?: string;
}

export interface GitHubUpsertResult {
  action: "created" | "updated";
  path: string;
  sha: string;
  fileUrl: string | null;
  commitSha: string | null;
  commitUrl: string | null;
}

export interface GitHubDeleteResult {
  path: string;
  commitSha: string | null;
  commitUrl: string | null;
}

export function getGitHubConfig(): GitHubConfig {
  const token = process.env.GITHUB_TOKEN?.trim() || "";
  const owner = process.env.GITHUB_OWNER?.trim() || "";
  const repo = process.env.GITHUB_REPO?.trim() || "";
  const branch = process.env.GITHUB_BRANCH?.trim() || DEFAULT_BRANCH;
  const rawContentDir = process.env.GITHUB_CONTENT_DIR?.trim() || DEFAULT_CONTENT_DIR;
  const contentDir = rawContentDir.replace(/^\/+|\/+$/g, "");

  const missing: string[] = [];
  if (!token) missing.push("GITHUB_TOKEN");
  if (!owner) missing.push("GITHUB_OWNER");
  if (!repo) missing.push("GITHUB_REPO");

  if (missing.length > 0) {
    throw new GitHubApiError(
      `Missing required environment variable(s): ${missing.join(", ")}. Configure them in Vercel Project Settings → Environment Variables (or .env.local for development).`,
      503
    );
  }

  if (!OWNER_REPO_PATTERN.test(owner) || !OWNER_REPO_PATTERN.test(repo)) {
    throw new GitHubApiError("Invalid GITHUB_OWNER or GITHUB_REPO format.", 500);
  }

  if (
    !contentDir ||
    contentDir.split("/").some((segment) => segment === "." || segment === ".." || !SAFE_PATH_SEGMENT_PATTERN.test(segment))
  ) {
    throw new GitHubApiError("Invalid GITHUB_CONTENT_DIR configuration.", 500);
  }

  return { token, owner, repo, branch, contentDir };
}

export function buildRepoPostPath(config: GitHubConfig, slug: string): string {
  return `${config.contentDir}/${slug}.md`;
}

function encodeGitHubPath(repoPath: string): string {
  return repoPath
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function buildHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": GITHUB_API_VERSION,
    "User-Agent": "fridgerepairinkakinada-blog-cms",
  };
}

function sanitizeGitHubErrorMessage(status: number, apiMessage?: string): string {
  if (status === 401) {
    return "GitHub authentication failed. Verify that GITHUB_TOKEN is valid and not expired.";
  }
  if (status === 403) {
    return "GitHub denied access. Ensure GITHUB_TOKEN has 'Contents: Read and write' permission for this repository.";
  }
  if (status === 404) {
    return "Repository, branch, or file was not found on GitHub. Check GITHUB_OWNER, GITHUB_REPO, and GITHUB_BRANCH.";
  }
  if (status === 409) {
    return "This post was modified on GitHub since you opened it. Reload the post and try saving again.";
  }
  if (status === 422) {
    return apiMessage
      ? `GitHub rejected the request: ${apiMessage}`
      : "GitHub rejected the commit payload. Check the branch name and file path.";
  }
  return apiMessage
    ? `GitHub API error (${status}): ${apiMessage}`
    : `GitHub API request failed with status ${status}.`;
}

async function parseErrorMessage(response: Response): Promise<string | undefined> {
  try {
    const data = (await response.json()) as { message?: unknown };
    return typeof data.message === "string" ? data.message : undefined;
  } catch {
    return undefined;
  }
}

export async function listRepoFilesInDir(
  config: GitHubConfig,
  dirPath: string
): Promise<GitHubContentEntry[]> {
  const cleanDir = dirPath.replace(/^\/+|\/+$/g, "");
  const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(
    config.repo
  )}/contents/${encodeGitHubPath(cleanDir)}?ref=${encodeURIComponent(config.branch)}`;

  const response = await fetch(url, {
    method: "GET",
    headers: buildHeaders(config.token),
    cache: "no-store",
  });

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    const apiMessage = await parseErrorMessage(response);
    throw new GitHubApiError(
      sanitizeGitHubErrorMessage(response.status, apiMessage),
      response.status
    );
  }

  const payload = (await response.json()) as unknown;
  if (!Array.isArray(payload)) {
    return [];
  }

  return (payload as GitHubContentEntry[]).filter((entry) => entry.type === "file");
}

export async function listRepoMarkdownFiles(
  config: GitHubConfig
): Promise<GitHubContentEntry[]> {
  const files = await listRepoFilesInDir(config, config.contentDir);
  return files.filter((entry) => entry.name.endsWith(".md"));
}

export async function getRepoFile(
  config: GitHubConfig,
  repoPath: string
): Promise<{ sha: string; content: string; fileUrl: string | null } | null> {
  const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(
    config.repo
  )}/contents/${encodeGitHubPath(repoPath)}?ref=${encodeURIComponent(config.branch)}`;

  const response = await fetch(url, {
    method: "GET",
    headers: buildHeaders(config.token),
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    const apiMessage = await parseErrorMessage(response);
    throw new GitHubApiError(
      sanitizeGitHubErrorMessage(response.status, apiMessage),
      response.status
    );
  }

  const data = (await response.json()) as GitHubFileResponse;
  if (typeof data.sha !== "string" || typeof data.content !== "string") {
    throw new GitHubApiError("Unexpected file response received from GitHub.", 502);
  }

  const decoded = Buffer.from(data.content.replace(/\n/g, ""), "base64").toString("utf8");
  return {
    sha: data.sha,
    content: decoded,
    fileUrl: data.html_url ?? null,
  };
}

export async function upsertRepoFile(
  config: GitHubConfig,
  params: {
    path: string;
    content: string;
    message: string;
    sha?: string;
  }
): Promise<GitHubUpsertResult> {
  const encodedContent = Buffer.from(params.content, "utf8").toString("base64");
  return upsertRepoBase64File(config, {
    path: params.path,
    contentBase64: encodedContent,
    message: params.message,
    sha: params.sha,
  });
}

export async function upsertRepoBinaryFile(
  config: GitHubConfig,
  params: {
    path: string;
    bytes: Buffer;
    message: string;
    sha?: string;
  }
): Promise<GitHubUpsertResult> {
  return upsertRepoBase64File(config, {
    path: params.path,
    contentBase64: params.bytes.toString("base64"),
    message: params.message,
    sha: params.sha,
  });
}

async function upsertRepoBase64File(
  config: GitHubConfig,
  params: {
    path: string;
    contentBase64: string;
    message: string;
    sha?: string;
  }
): Promise<GitHubUpsertResult> {
  const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(
    config.repo
  )}/contents/${encodeGitHubPath(params.path)}`;

  const body: {
    message: string;
    content: string;
    branch: string;
    sha?: string;
  } = {
    message: params.message,
    content: params.contentBase64,
    branch: config.branch,
  };

  if (params.sha) {
    body.sha = params.sha;
  }

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      ...buildHeaders(config.token),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    const apiMessage = await parseErrorMessage(response);
    throw new GitHubApiError(
      sanitizeGitHubErrorMessage(response.status, apiMessage),
      response.status
    );
  }

  const data = (await response.json()) as {
    content?: { path?: string; sha?: string; html_url?: string };
    commit?: { sha?: string; html_url?: string };
  };

  return {
    action: params.sha ? "updated" : "created",
    path: data.content?.path ?? params.path,
    sha: data.content?.sha ?? "",
    fileUrl: data.content?.html_url ?? null,
    commitSha: data.commit?.sha ?? null,
    commitUrl: data.commit?.html_url ?? null,
  };
}

export async function deleteRepoFile(
  config: GitHubConfig,
  params: {
    path: string;
    message: string;
    sha: string;
  }
): Promise<GitHubDeleteResult> {
  const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(config.owner)}/${encodeURIComponent(
    config.repo
  )}/contents/${encodeGitHubPath(params.path)}`;

  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      ...buildHeaders(config.token),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: params.message,
      sha: params.sha,
      branch: config.branch,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const apiMessage = await parseErrorMessage(response);
    throw new GitHubApiError(
      sanitizeGitHubErrorMessage(response.status, apiMessage),
      response.status
    );
  }

  const data = (await response.json()) as {
    commit?: { sha?: string; html_url?: string };
  };

  return {
    path: params.path,
    commitSha: data.commit?.sha ?? null,
    commitUrl: data.commit?.html_url ?? null,
  };
}
