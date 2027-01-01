import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { handleApiError, jsonResponse, requireAdmin } from "@/lib/blog-api";
import { getGitHubConfig, getRepoFile, upsertRepoFile } from "@/lib/github";
import {
  MAX_REVIEWS,
  REVIEWS_FILE_PATH,
  isValidReviewId,
  sortReviewsNewestFirst,
  validateReviewInput,
  validateReviewsList,
  type CustomerReview,
} from "@/lib/reviews-shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function parseReviewsJson(content: string): CustomerReview[] {
  const trimmed = content.trim();
  if (!trimmed) return [];
  const parsed = JSON.parse(trimmed) as unknown;
  const validated = validateReviewsList(parsed);
  if (!validated.ok) {
    throw new Error(validated.error);
  }
  return validated.data;
}

function getExpectedSha(record: Record<string, unknown>): string | undefined {
  return typeof record.expectedSha === "string" && record.expectedSha.trim().length > 0
    ? record.expectedSha.trim()
    : undefined;
}

export async function GET(request: Request) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const config = getGitHubConfig();
    const file = await getRepoFile(config, REVIEWS_FILE_PATH);

    if (!file) {
      return jsonResponse({
        reviews: [],
        sha: null,
        path: REVIEWS_FILE_PATH,
        repo: `${config.owner}/${config.repo}`,
        branch: config.branch,
        fileUrl: null,
      });
    }

    let reviews: CustomerReview[];
    try {
      reviews = parseReviewsJson(file.content);
    } catch (parseError) {
      return jsonResponse(
        {
          error: `Existing ${REVIEWS_FILE_PATH} could not be parsed: ${
            parseError instanceof Error ? parseError.message : "invalid JSON"
          }`,
        },
        500
      );
    }

    return jsonResponse({
      reviews,
      sha: file.sha,
      path: REVIEWS_FILE_PATH,
      repo: `${config.owner}/${config.repo}`,
      branch: config.branch,
      fileUrl: file.fileUrl,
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

  if (!body || typeof body !== "object") {
    return jsonResponse({ error: "Request body must be a JSON object." }, 400);
  }

  const record = body as Record<string, unknown>;
  const validated = validateReviewInput(record.review ?? record);
  if (!validated.ok) {
    return jsonResponse({ error: validated.error }, 400);
  }

  const expectedSha = getExpectedSha(record);

  try {
    const config = getGitHubConfig();
    const existingFile = await getRepoFile(config, REVIEWS_FILE_PATH);

    if (expectedSha && existingFile && expectedSha !== existingFile.sha) {
      return jsonResponse(
        {
          error:
            "Reviews were modified on GitHub since you opened them. Refresh and try again.",
        },
        409
      );
    }

    const currentReviews = existingFile ? parseReviewsJson(existingFile.content) : [];
    if (currentReviews.length >= MAX_REVIEWS) {
      return jsonResponse(
        { error: `Maximum of ${MAX_REVIEWS} reviews reached.` },
        400
      );
    }

    const nowIso = new Date().toISOString();
    const newReview: CustomerReview = {
      id: `rev_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
      ...validated.data,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const nextReviews = sortReviewsNewestFirst([newReview, ...currentReviews]);
    const formattedJson = `${JSON.stringify(nextReviews, null, 2)}\n`;
    const actionLabel = newReview.published ? "publish" : "save draft";
    const result = await upsertRepoFile(config, {
      path: REVIEWS_FILE_PATH,
      content: formattedJson,
      message: `reviews: ${actionLabel} customer review`,
      sha: expectedSha ?? existingFile?.sha,
    });

    revalidatePath("/");

    return jsonResponse(
      {
        status: "ok",
        review: newReview,
        reviews: nextReviews,
        sha: result.sha,
        path: result.path,
        branch: config.branch,
        fileUrl: result.fileUrl,
        commitSha: result.commitSha,
        commitUrl: result.commitUrl,
        message: newReview.published
          ? "Review published to GitHub. Vercel will automatically rebuild and show it on the homepage."
          : "Draft review saved to GitHub (hidden from the homepage until published).",
      },
      201
    );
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
  const id = typeof record.id === "string" ? record.id.trim() : "";
  if (!isValidReviewId(id)) {
    return jsonResponse({ error: "Valid review id is required." }, 400);
  }

  const expectedSha = getExpectedSha(record);

  try {
    const config = getGitHubConfig();
    const existingFile = await getRepoFile(config, REVIEWS_FILE_PATH);
    if (!existingFile) {
      return jsonResponse({ error: "Reviews file not found." }, 404);
    }

    if (expectedSha && expectedSha !== existingFile.sha) {
      return jsonResponse(
        {
          error:
            "Reviews were modified on GitHub since you opened them. Refresh and try again.",
        },
        409
      );
    }

    const currentReviews = parseReviewsJson(existingFile.content);
    const targetIndex = currentReviews.findIndex((item) => item.id === id);
    if (targetIndex === -1) {
      return jsonResponse({ error: "Review not found." }, 404);
    }

    const target = currentReviews[targetIndex];
    const isPublishToggleOnly =
      record.review === undefined && typeof record.published === "boolean";

    let updatedReview: CustomerReview;
    let commitMessage: string;
    let responseMessage: string;

    if (isPublishToggleOnly) {
      const nextPublished = record.published as boolean;
      updatedReview = {
        ...target,
        published: nextPublished,
        updatedAt: new Date().toISOString(),
      };
      commitMessage = nextPublished
        ? "reviews: publish customer review"
        : "reviews: unpublish customer review";
      responseMessage = nextPublished
        ? "Review published on GitHub. Vercel will automatically rebuild and display it on the homepage."
        : "Review unpublished on GitHub. It will be hidden from the homepage after rebuild.";
    } else {
      const validated = validateReviewInput(record.review ?? record);
      if (!validated.ok) {
        return jsonResponse({ error: validated.error }, 400);
      }
      updatedReview = {
        id: target.id,
        ...validated.data,
        createdAt: target.createdAt,
        updatedAt: new Date().toISOString(),
      };
      commitMessage = updatedReview.published
        ? "reviews: update published customer review"
        : "reviews: update draft customer review";
      responseMessage = updatedReview.published
        ? "Review updated and published on GitHub. Vercel will automatically rebuild and display it."
        : "Draft review updated on GitHub (hidden from the homepage until published).";
    }

    const nextReviews = sortReviewsNewestFirst(
      currentReviews.map((item, idx) => (idx === targetIndex ? updatedReview : item))
    );
    const formattedJson = `${JSON.stringify(nextReviews, null, 2)}\n`;
    const result = await upsertRepoFile(config, {
      path: REVIEWS_FILE_PATH,
      content: formattedJson,
      message: commitMessage,
      sha: expectedSha ?? existingFile.sha,
    });

    revalidatePath("/");

    return jsonResponse({
      status: "ok",
      review: updatedReview,
      reviews: nextReviews,
      sha: result.sha,
      path: result.path,
      branch: config.branch,
      fileUrl: result.fileUrl,
      commitSha: result.commitSha,
      commitUrl: result.commitUrl,
      message: responseMessage,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: Request) {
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
  const id = typeof record.id === "string" ? record.id.trim() : "";
  if (!isValidReviewId(id)) {
    return jsonResponse({ error: "Valid review id is required." }, 400);
  }

  const expectedSha = getExpectedSha(record);

  try {
    const config = getGitHubConfig();
    const existingFile = await getRepoFile(config, REVIEWS_FILE_PATH);
    if (!existingFile) {
      return jsonResponse({ error: "Reviews file not found." }, 404);
    }

    if (expectedSha && expectedSha !== existingFile.sha) {
      return jsonResponse(
        {
          error:
            "Reviews were modified on GitHub since you opened them. Refresh and try again.",
        },
        409
      );
    }

    const currentReviews = parseReviewsJson(existingFile.content);
    const exists = currentReviews.some((item) => item.id === id);
    if (!exists) {
      return jsonResponse({ error: "Review not found." }, 404);
    }

    const nextReviews = currentReviews.filter((item) => item.id !== id);
    const formattedJson = `${JSON.stringify(nextReviews, null, 2)}\n`;
    const result = await upsertRepoFile(config, {
      path: REVIEWS_FILE_PATH,
      content: formattedJson,
      message: "reviews: delete customer review",
      sha: expectedSha ?? existingFile.sha,
    });

    revalidatePath("/");

    return jsonResponse({
      status: "ok",
      deletedId: id,
      reviews: nextReviews,
      sha: result.sha,
      path: result.path,
      branch: config.branch,
      fileUrl: result.fileUrl,
      commitSha: result.commitSha,
      commitUrl: result.commitUrl,
      message:
        "Review deleted from GitHub. Vercel will automatically rebuild and remove it from the homepage.",
    });
  } catch (error) {
    return handleApiError(error);
  }
}
