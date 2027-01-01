import { MessageSquareQuote, Star } from "lucide-react";
import { getPublishedReviewStats } from "@/lib/reviews";
import { formatReviewDate } from "@/lib/reviews-shared";
import { RevealSection } from "@/components/RevealSection";

export function CustomerReviews() {
  const { publishedReviews, totalCount, averageRating } = getPublishedReviewStats();

  if (totalCount === 0) {
    return null;
  }

  return (
    <RevealSection>
      <section
        id="reviews"
        className="border-t border-slate-200 bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                Customer Feedback
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Customer Reviews &amp; Ratings
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Genuine feedback shared directly by customers with their permission.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-xs">
              <div className="text-2xl font-black tracking-tight text-[#0F172A]">
                {averageRating.toFixed(1)}
                <span className="text-sm font-bold text-slate-500"> / 5</span>
              </div>
              <div>
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`Average rating ${averageRating.toFixed(1)} out of 5`}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${
                        n <= Math.round(averageRating)
                          ? "fill-amber-400 text-amber-500"
                          : "fill-slate-100 text-slate-300"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-0.5 text-xs font-semibold text-slate-600">
                  {totalCount} published {totalCount === 1 ? "review" : "reviews"}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publishedReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-xs transition-all duration-300 hover:border-sky-300 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`h-4 w-4 ${
                            n <= review.rating
                              ? "fill-amber-400 text-amber-500"
                              : "fill-slate-100 text-slate-300"
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-[#0369A1]">
                      {review.serviceType}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.feedback}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between gap-2 border-t border-slate-200/80 pt-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#0F172A]">
                      {review.customerName}
                    </p>
                    {review.locality ? (
                      <p className="truncate text-xs font-medium text-slate-500">
                        {review.locality}
                      </p>
                    ) : null}
                  </div>
                  <time
                    dateTime={review.reviewDate}
                    className="shrink-0 text-xs font-semibold text-slate-500"
                  >
                    {formatReviewDate(review.reviewDate)}
                  </time>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </RevealSection>
  );
}
