export const REVIEWS_FILE_PATH = "src/data/reviews.json";
export const MAX_REVIEWS = 200;
export const MAX_REVIEW_NAME_LENGTH = 80;
export const MAX_REVIEW_LOCALITY_LENGTH = 80;
export const MAX_REVIEW_SERVICE_LENGTH = 80;
export const MIN_REVIEW_FEEDBACK_LENGTH = 10;
export const MAX_REVIEW_FEEDBACK_LENGTH = 1000;

export const REVIEW_SERVICE_TYPES = [
  "General Fridge Checkup",
  "Single Door Refrigerator",
  "Double Door (Non-Inverter)",
  "Double Door (Inverter)",
  "Side-by-Side Refrigerator",
  "Cooling / Gas Issue",
  "Water Leakage / Drain",
  "Other Refrigerator Service",
] as const;

export type ReviewRating = 1 | 2 | 3 | 4 | 5;

export interface CustomerReview {
  id: string;
  customerName: string;
  locality?: string;
  serviceType: string;
  rating: ReviewRating;
  feedback: string;
  reviewDate: string; // YYYY-MM-DD
  published: boolean;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

export interface ReviewDraftInput {
  customerName: string;
  locality?: string;
  serviceType: string;
  rating: number;
  feedback: string;
  reviewDate: string;
  published?: boolean;
}

export interface ReviewStats {
  publishedReviews: CustomerReview[];
  totalCount: number;
  averageRating: number;
}

const REVIEW_ID_PATTERN = /^[a-zA-Z0-9_-]{4,64}$/;
const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_LIKE_PATTERN = /(?:\+?\d[\s\-().]*){7,}/;

function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function isValidReviewId(id: string): boolean {
  return REVIEW_ID_PATTERN.test(id);
}

export function isValidReviewDate(value: string): boolean {
  const trimmed = value.trim();
  if (!DATE_ONLY_PATTERN.test(trimmed)) return false;
  const parsed = new Date(`${trimmed}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === trimmed;
}

export function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

export function formatReviewDate(dateStr: string): string {
  if (!isValidReviewDate(dateStr)) {
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) return dateStr;
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(parsed);
  }
  const parsed = new Date(`${dateStr}T00:00:00.000Z`);
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function containsPrivateContactInfo(text: string): boolean {
  return EMAIL_PATTERN.test(text) || PHONE_LIKE_PATTERN.test(text);
}

export function validateReviewInput(
  raw: unknown
):
  | {
      ok: true;
      data: {
        customerName: string;
        locality?: string;
        serviceType: string;
        rating: ReviewRating;
        feedback: string;
        reviewDate: string;
        published: boolean;
      };
    }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Review data must be a JSON object." };
  }

  const record = raw as Record<string, unknown>;

  const customerName =
    typeof record.customerName === "string"
      ? normalizeWhitespace(record.customerName)
      : "";
  if (customerName.length < 2) {
    return {
      ok: false,
      error: "Customer display name must be at least 2 characters.",
    };
  }
  if (customerName.length > MAX_REVIEW_NAME_LENGTH) {
    return {
      ok: false,
      error: `Customer display name must be ${MAX_REVIEW_NAME_LENGTH} characters or fewer.`,
    };
  }
  if (containsPrivateContactInfo(customerName)) {
    return {
      ok: false,
      error: "Do not include phone numbers or email addresses in the customer name.",
    };
  }

  const localityRaw =
    typeof record.locality === "string" ? normalizeWhitespace(record.locality) : "";
  if (localityRaw.length > MAX_REVIEW_LOCALITY_LENGTH) {
    return {
      ok: false,
      error: `Locality must be ${MAX_REVIEW_LOCALITY_LENGTH} characters or fewer.`,
    };
  }
  if (localityRaw && containsPrivateContactInfo(localityRaw)) {
    return {
      ok: false,
      error: "Do not include phone numbers or email addresses in the locality.",
    };
  }

  const serviceType =
    typeof record.serviceType === "string"
      ? normalizeWhitespace(record.serviceType)
      : "";
  if (!serviceType) {
    return { ok: false, error: "Please select a service type." };
  }
  if (serviceType.length > MAX_REVIEW_SERVICE_LENGTH) {
    return {
      ok: false,
      error: `Service type must be ${MAX_REVIEW_SERVICE_LENGTH} characters or fewer.`,
    };
  }

  const ratingNum =
    typeof record.rating === "number"
      ? record.rating
      : typeof record.rating === "string" && record.rating.trim() !== ""
        ? Number(record.rating)
        : NaN;
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return { ok: false, error: "Star rating must be a whole number between 1 and 5." };
  }

  const feedback =
    typeof record.feedback === "string" ? record.feedback.replace(/\r\n/g, "\n").trim() : "";
  if (feedback.length < MIN_REVIEW_FEEDBACK_LENGTH) {
    return {
      ok: false,
      error: `Customer feedback must be at least ${MIN_REVIEW_FEEDBACK_LENGTH} characters.`,
    };
  }
  if (feedback.length > MAX_REVIEW_FEEDBACK_LENGTH) {
    return {
      ok: false,
      error: `Customer feedback must be ${MAX_REVIEW_FEEDBACK_LENGTH} characters or fewer.`,
    };
  }
  if (containsPrivateContactInfo(feedback)) {
    return {
      ok: false,
      error:
        "Do not include phone numbers, email addresses, or other private contact info in customer feedback.",
    };
  }

  const reviewDate =
    typeof record.reviewDate === "string" ? record.reviewDate.trim() : "";
  if (!isValidReviewDate(reviewDate)) {
    return {
      ok: false,
      error: "Review date must be a valid date in YYYY-MM-DD format.",
    };
  }

  const published =
    typeof record.published === "boolean" ? record.published : false;

  return {
    ok: true,
    data: {
      customerName,
      ...(localityRaw ? { locality: localityRaw } : {}),
      serviceType,
      rating: ratingNum as ReviewRating,
      feedback,
      reviewDate,
      published,
    },
  };
}

export function validateReviewsList(
  raw: unknown
): { ok: true; data: CustomerReview[] } | { ok: false; error: string } {
  if (!Array.isArray(raw)) {
    return { ok: false, error: "Reviews JSON must be an array." };
  }
  if (raw.length > MAX_REVIEWS) {
    return {
      ok: false,
      error: `You can store up to ${MAX_REVIEWS} reviews.`,
    };
  }

  const normalized: CustomerReview[] = [];
  const seenIds = new Set<string>();

  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== "object") {
      return { ok: false, error: `Review #${i + 1} must be an object.` };
    }
    const record = item as Record<string, unknown>;
    const id = typeof record.id === "string" ? record.id.trim() : "";
    if (!isValidReviewId(id)) {
      return { ok: false, error: `Review #${i + 1} has an invalid id.` };
    }
    if (seenIds.has(id)) {
      return { ok: false, error: `Duplicate review id detected: ${id}` };
    }
    seenIds.add(id);

    const validated = validateReviewInput(record);
    if (!validated.ok) {
      return { ok: false, error: `Review #${i + 1}: ${validated.error}` };
    }

    const nowIso = new Date().toISOString();
    const createdAt =
      typeof record.createdAt === "string" && !Number.isNaN(Date.parse(record.createdAt))
        ? new Date(record.createdAt).toISOString()
        : nowIso;
    const updatedAt =
      typeof record.updatedAt === "string" && !Number.isNaN(Date.parse(record.updatedAt))
        ? new Date(record.updatedAt).toISOString()
        : createdAt;

    normalized.push({
      id,
      ...validated.data,
      createdAt,
      updatedAt,
    });
  }

  return { ok: true, data: sortReviewsNewestFirst(normalized) };
}

export function sortReviewsNewestFirst(reviews: CustomerReview[]): CustomerReview[] {
  return [...reviews].sort((a, b) => {
    const dateDiff = b.reviewDate.localeCompare(a.reviewDate);
    if (dateDiff !== 0) return dateDiff;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function computeReviewStats(reviews: CustomerReview[]): ReviewStats {
  const publishedReviews = sortReviewsNewestFirst(
    reviews.filter((review) => review.published === true)
  );
  const totalCount = publishedReviews.length;
  if (totalCount === 0) {
    return {
      publishedReviews: [],
      totalCount: 0,
      averageRating: 0,
    };
  }
  const sum = publishedReviews.reduce((acc, item) => acc + item.rating, 0);
  const averageRating = Math.round((sum / totalCount) * 10) / 10;
  return {
    publishedReviews,
    totalCount,
    averageRating,
  };
}
