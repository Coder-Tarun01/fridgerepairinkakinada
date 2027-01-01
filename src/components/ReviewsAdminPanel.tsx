"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  MessageSquareQuote,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Star,
  Trash2,
} from "lucide-react";
import {
  MAX_REVIEW_FEEDBACK_LENGTH,
  MAX_REVIEW_LOCALITY_LENGTH,
  MAX_REVIEW_NAME_LENGTH,
  REVIEWS_FILE_PATH,
  REVIEW_SERVICE_TYPES,
  computeReviewStats,
  formatReviewDate,
  getTodayDateString,
  validateReviewInput,
  type CustomerReview,
  type ReviewRating,
} from "@/lib/reviews-shared";

interface ReviewsAdminPanelProps {
  adminSecret: string;
}

interface ActionResult {
  branch: string;
  commitUrl: string | null;
  fileUrl: string | null;
  message: string;
}

export function ReviewsAdminPanel({ adminSecret }: ReviewsAdminPanelProps) {
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [sha, setSha] = useState<string | null>(null);
  const [branch, setBranch] = useState<string>("main");
  const [filePath, setFilePath] = useState<string>(REVIEWS_FILE_PATH);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [locality, setLocality] = useState("");
  const [serviceType, setServiceType] = useState<string>(REVIEW_SERVICE_TYPES[0]);
  const [rating, setRating] = useState<ReviewRating>(5);
  const [feedback, setFeedback] = useState("");
  const [reviewDate, setReviewDate] = useState<string>(() => getTodayDateString());
  const [editingPublished, setEditingPublished] = useState<boolean>(true);

  const [error, setError] = useState<string | null>(null);
  const [actionResult, setActionResult] = useState<ActionResult | null>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/reviews", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${adminSecret}`,
        },
        cache: "no-store",
      });
      const data = (await response.json()) as {
        reviews?: CustomerReview[];
        sha?: string | null;
        branch?: string;
        path?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Failed to load customer reviews from GitHub.");
        return;
      }

      setReviews(data.reviews ?? []);
      setSha(data.sha ?? null);
      if (data.branch) setBranch(data.branch);
      if (data.path) setFilePath(data.path);
    } catch {
      setError("Network error while loading customer reviews.");
    } finally {
      setLoading(false);
    }
  }, [adminSecret]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/reviews", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${adminSecret}`,
          },
          cache: "no-store",
        });
        const data = (await response.json()) as {
          reviews?: CustomerReview[];
          sha?: string | null;
          branch?: string;
          path?: string;
          error?: string;
        };

        if (cancelled) return;
        if (!response.ok) {
          setError(data.error ?? "Failed to load customer reviews from GitHub.");
          return;
        }
        setReviews(data.reviews ?? []);
        setSha(data.sha ?? null);
        if (data.branch) setBranch(data.branch);
        if (data.path) setFilePath(data.path);
      } catch {
        if (!cancelled) {
          setError("Network error while loading customer reviews.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [adminSecret]);

  function resetForm() {
    setEditingId(null);
    setCustomerName("");
    setLocality("");
    setServiceType(REVIEW_SERVICE_TYPES[0]);
    setRating(5);
    setFeedback("");
    setReviewDate(getTodayDateString());
    setEditingPublished(true);
    setError(null);
  }

  function handleStartEdit(review: CustomerReview) {
    setEditingId(review.id);
    setCustomerName(review.customerName);
    setLocality(review.locality ?? "");
    setServiceType(review.serviceType);
    setRating(review.rating);
    setFeedback(review.feedback);
    setReviewDate(review.reviewDate);
    setEditingPublished(review.published);
    setError(null);
    setActionResult(null);
    setConfirmDeleteId(null);
  }

  async function saveReview(publishFlag: boolean) {
    const validation = validateReviewInput({
      customerName,
      locality,
      serviceType,
      rating,
      feedback,
      reviewDate,
      published: publishFlag,
    });

    if (!validation.ok) {
      setError(validation.error);
      return;
    }

    setSubmitting(true);
    setError(null);
    setActionResult(null);

    try {
      const isEditing = editingId !== null;
      const response = await fetch("/api/reviews", {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminSecret}`,
        },
        body: JSON.stringify({
          ...(isEditing ? { id: editingId } : {}),
          review: validation.data,
          expectedSha: sha ?? undefined,
        }),
      });

      const data = (await response.json()) as {
        reviews?: CustomerReview[];
        sha?: string;
        branch?: string;
        path?: string;
        commitUrl?: string | null;
        fileUrl?: string | null;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Failed to save customer review.");
        return;
      }

      setReviews(data.reviews ?? reviews);
      if (data.sha) setSha(data.sha);
      if (data.branch) setBranch(data.branch);
      if (data.path) setFilePath(data.path);
      setActionResult({
        branch: data.branch ?? branch,
        commitUrl: data.commitUrl ?? null,
        fileUrl: data.fileUrl ?? null,
        message: data.message ?? "Review saved to GitHub.",
      });
      resetForm();
    } catch {
      setError("Network error while saving review.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleFormSubmit(event: FormEvent) {
    event.preventDefault();
    void saveReview(editingId ? editingPublished : true);
  }

  async function handleTogglePublish(review: CustomerReview) {
    setBusyId(review.id);
    setError(null);
    setActionResult(null);
    try {
      const response = await fetch("/api/reviews", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminSecret}`,
        },
        body: JSON.stringify({
          id: review.id,
          published: !review.published,
          expectedSha: sha ?? undefined,
        }),
      });
      const data = (await response.json()) as {
        reviews?: CustomerReview[];
        sha?: string;
        branch?: string;
        commitUrl?: string | null;
        fileUrl?: string | null;
        message?: string;
        error?: string;
      };
      if (!response.ok) {
        setError(data.error ?? "Failed to update review visibility.");
        return;
      }
      setReviews(data.reviews ?? reviews);
      if (data.sha) setSha(data.sha);
      if (editingId === review.id) setEditingPublished(!review.published);
      setActionResult({
        branch: data.branch ?? branch,
        commitUrl: data.commitUrl ?? null,
        fileUrl: data.fileUrl ?? null,
        message: data.message ?? "Review visibility updated.",
      });
    } catch {
      setError("Network error while updating review visibility.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete(id: string) {
    setBusyId(id);
    setError(null);
    setActionResult(null);
    try {
      const response = await fetch("/api/reviews", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminSecret}`,
        },
        body: JSON.stringify({
          id,
          expectedSha: sha ?? undefined,
        }),
      });
      const data = (await response.json()) as {
        reviews?: CustomerReview[];
        sha?: string;
        branch?: string;
        commitUrl?: string | null;
        fileUrl?: string | null;
        message?: string;
        error?: string;
      };
      if (!response.ok) {
        setError(data.error ?? "Failed to delete review.");
        return;
      }
      setReviews(data.reviews ?? reviews.filter((r) => r.id !== id));
      if (data.sha) setSha(data.sha);
      if (editingId === id) resetForm();
      setConfirmDeleteId(null);
      setActionResult({
        branch: data.branch ?? branch,
        commitUrl: data.commitUrl ?? null,
        fileUrl: data.fileUrl ?? null,
        message: data.message ?? "Review deleted from GitHub.",
      });
    } catch {
      setError("Network error while deleting review.");
    } finally {
      setBusyId(null);
    }
  }

  const stats = computeReviewStats(reviews);
  const draftCount = reviews.length - stats.totalCount;

  return (
    <div className="mt-6 space-y-6">
      {/* Header & Stats */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                Customer Reviews &amp; Ratings
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Add only genuine customer feedback entered with permission. Saved directly to{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px]">
                  {filePath}
                </code>{" "}
                on <code className="font-mono text-[11px]">{branch}</code>. Never enter phone
                numbers or private details.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void loadReviews()}
            disabled={loading || submitting || busyId !== null}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Total Entries
            </p>
            <p className="mt-1 text-xl font-black text-[#0F172A]">{reviews.length}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              Published Live
            </p>
            <p className="mt-1 text-xl font-black text-emerald-950">{stats.totalCount}</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
              Draft / Hidden
            </p>
            <p className="mt-1 text-xl font-black text-amber-950">{draftCount}</p>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0369A1]">
              Published Avg
            </p>
            <p className="mt-1 text-xl font-black text-[#0F172A]">
              {stats.totalCount > 0 ? `${stats.averageRating.toFixed(1)} / 5` : "—"}
            </p>
          </div>
        </div>
      </div>

      {actionResult ? (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-bold">{actionResult.message}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-xs font-bold">
                {actionResult.commitUrl ? (
                  <a
                    href={actionResult.commitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                  >
                    <span>View Commit</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {actionResult.fileUrl ? (
                  <a
                    href={actionResult.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                  >
                    <span>View JSON</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleFormSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-extrabold text-[#0F172A]">
              {editingId ? "Edit Customer Review" : "Add Customer Review"}
            </h3>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#0F172A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancel Edit</span>
              </button>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="review-customer-name"
              className="block text-xs font-bold text-slate-700"
            >
              Customer Display Name <span className="text-red-600">*</span>
            </label>
            <input
              id="review-customer-name"
              type="text"
              required
              maxLength={MAX_REVIEW_NAME_LENGTH}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g., Srinivas R."
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="review-locality"
                className="block text-xs font-bold text-slate-700"
              >
                Locality (Optional)
              </label>
              <input
                id="review-locality"
                type="text"
                maxLength={MAX_REVIEW_LOCALITY_LENGTH}
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="e.g., Sarpavaram"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div>
              <label
                htmlFor="review-date"
                className="block text-xs font-bold text-slate-700"
              >
                Review Date <span className="text-red-600">*</span>
              </label>
              <input
                id="review-date"
                type="date"
                required
                value={reviewDate}
                onChange={(e) => setReviewDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="review-service-type"
              className="block text-xs font-bold text-slate-700"
            >
              Service Type <span className="text-red-600">*</span>
            </label>
            <select
              id="review-service-type"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
            >
              {REVIEW_SERVICE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-bold text-slate-700">
              Star Rating (1–5) <span className="text-red-600">*</span>
            </span>
            <div
              role="radiogroup"
              aria-label="Star rating"
              className="mt-1.5 flex items-center gap-1.5"
            >
              {([1, 2, 3, 4, 5] as ReviewRating[]).map((value) => {
                const selected = value <= rating;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={rating === value}
                    aria-label={`${value} star${value === 1 ? "" : "s"}`}
                    onClick={() => setRating(value)}
                    className="rounded-lg p-1.5 transition hover:bg-amber-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <Star
                      className={`h-6 w-6 ${
                        selected
                          ? "fill-amber-400 text-amber-500"
                          : "fill-slate-100 text-slate-300"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              <span className="ml-2 text-xs font-bold text-slate-600">{rating} / 5</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="review-feedback"
                className="block text-xs font-bold text-slate-700"
              >
                Customer Feedback <span className="text-red-600">*</span>
              </label>
              <span className="text-[11px] text-slate-500">
                {feedback.length}/{MAX_REVIEW_FEEDBACK_LENGTH}
              </span>
            </div>
            <textarea
              id="review-feedback"
              required
              rows={4}
              maxLength={MAX_REVIEW_FEEDBACK_LENGTH}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Enter genuine customer feedback shared with permission (no phone numbers or emails)."
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              disabled={submitting || loading}
              onClick={() => void saveReview(true)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#166534] disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{editingId ? "Save & Publish" : "Publish Review"}</span>
            </button>
            <button
              type="button"
              disabled={submitting || loading}
              onClick={() => void saveReview(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
            >
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              <span>Save Draft</span>
            </button>
          </div>
        </form>

        {/* Reviews List */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <h3 className="border-b border-slate-100 pb-3 text-base font-extrabold text-[#0F172A]">
            Saved Reviews ({reviews.length})
          </h3>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Loading reviews from GitHub…</span>
            </div>
          ) : reviews.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <MessageSquareQuote
                className="mx-auto h-8 w-8 text-slate-400"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-bold text-slate-700">
                No customer reviews added yet
              </p>
              <p className="mt-1 text-xs text-slate-500">
                The homepage Customer Reviews &amp; Ratings section stays hidden until you publish
                at least one genuine review.
              </p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {reviews.map((review) => {
                const isBusy = busyId === review.id;
                const isConfirmingDelete = confirmDeleteId === review.id;
                return (
                  <li
                    key={review.id}
                    className={`rounded-xl border p-4 transition ${
                      editingId === review.id
                        ? "border-[#0284C7] bg-sky-50/40"
                        : "border-slate-200 bg-slate-50/60"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-[#0F172A]">
                            {review.customerName}
                          </span>
                          {review.locality ? (
                            <span className="text-xs font-medium text-slate-500">
                              • {review.locality}
                            </span>
                          ) : null}
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                              review.published
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {review.published ? "Published" : "Draft"}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                          <span
                            className="inline-flex items-center gap-0.5"
                            aria-label={`${review.rating} out of 5 stars`}
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star
                                key={n}
                                className={`h-3.5 w-3.5 ${
                                  n <= review.rating
                                    ? "fill-amber-400 text-amber-500"
                                    : "fill-slate-100 text-slate-300"
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </span>
                          <span className="rounded bg-white px-1.5 py-0.5 font-semibold text-[#0369A1] ring-1 ring-slate-200">
                            {review.serviceType}
                          </span>
                          <span>{formatReviewDate(review.reviewDate)}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy || submitting}
                          onClick={() => void handleTogglePublish(review)}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition disabled:opacity-50 ${
                            review.published
                              ? "border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100"
                              : "border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                          }`}
                        >
                          {isBusy ? (
                            <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                          ) : review.published ? (
                            <EyeOff className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Eye className="h-3 w-3" aria-hidden="true" />
                          )}
                          <span>{review.published ? "Unpublish" : "Publish"}</span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy || submitting}
                          onClick={() => handleStartEdit(review)}
                          aria-label={`Edit review by ${review.customerName}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy || submitting}
                          onClick={() => setConfirmDeleteId(review.id)}
                          aria-label={`Delete review by ${review.customerName}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {review.feedback}
                    </p>

                    {isConfirmingDelete ? (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-900">
                        <span className="font-semibold">
                          Permanently delete this review from GitHub?
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleConfirmDelete(review.id)}
                            className="rounded-md bg-red-600 px-2.5 py-1 font-bold text-white hover:bg-red-700 disabled:opacity-60"
                          >
                            {isBusy ? "Deleting…" : "Confirm Delete"}
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
