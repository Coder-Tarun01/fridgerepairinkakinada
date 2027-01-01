import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { getAllPosts } from "@/lib/blog";

const FEATURED_SLUGS = [
  "why-is-my-fridge-not-cooling-kakinada-guide",
  "fridge-bad-smell-kakinada",
  "fridge-keeps-running-kakinada",
  "fridge-side-walls-hot-kakinada",
  "freezer-cold-fridge-warm-kakinada-double-door",
  "fridge-water-leakage-kakinada-causes-fixes",
];

export function TroubleshootingGuides() {
  const allPosts = getAllPosts();
  const bySlug = new Map(allPosts.map((post) => [post.slug, post]));
  const featuredPosts = FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (post): post is NonNullable<typeof post> => Boolean(post)
  );

  if (featuredPosts.length === 0) {
    return null;
  }

  return (
    <section
      id="guides"
      className="border-t border-slate-200 bg-slate-50 py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Refrigerator Maintenance &amp; Troubleshooting
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Practical Fridge Troubleshooting Guides for Kakinada Homes
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Run through these safe refrigerator maintenance checks before calling a fridge
              technician in Kakinada.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0369A1] transition-colors duration-200 hover:text-[#0F172A]"
          >
            <span>Browse All {allPosts.length} Guides</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:border-sky-300 hover:shadow-md"
            >
              <div>
                {post.coverImage ? (
                  <Link href={`/blog/${post.slug}`} className="block overflow-hidden bg-slate-100">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={post.coverImage.src}
                        alt={post.coverImage.alt || post.title}
                        width={1280}
                        height={720}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                  </Link>
                ) : null}

                <div className="p-5 pb-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[#0369A1]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTimeMinutes} min read
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold leading-snug text-[#0F172A] transition-colors group-hover:text-[#0369A1] sm:text-lg">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-slate-100 p-5 pt-3.5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#0369A1] transition-transform group-hover:translate-x-0.5"
                >
                  <span>Read guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
