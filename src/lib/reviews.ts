import fs from "node:fs";
import path from "node:path";
import {
  computeReviewStats,
  validateReviewsList,
  type CustomerReview,
  type ReviewStats,
} from "@/lib/reviews-shared";

const REVIEWS_JSON_PATH = path.join(process.cwd(), "src", "data", "reviews.json");

export function getAllLocalReviews(): CustomerReview[] {
  try {
    if (!fs.existsSync(REVIEWS_JSON_PATH)) {
      return [];
    }
    const raw = fs.readFileSync(REVIEWS_JSON_PATH, "utf8").trim();
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    const validated = validateReviewsList(parsed);
    if (!validated.ok) {
      return [];
    }
    return validated.data;
  } catch {
    return [];
  }
}

export function getPublishedReviewStats(): ReviewStats {
  return computeReviewStats(getAllLocalReviews());
}
