import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Phone } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { formatBlogDate, getAllPosts } from "@/lib/blog";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const PATH = "/blog";
const PAGE_TITLE = "Fridge Repair Blog & Care Guides | Kakinada Fridge Care";
const PAGE_DESCRIPTION =
  "Practical refrigerator troubleshooting guides, inverter fridge tips, cooling fixes, and maintenance advice for homes in Kakinada.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    url: PATH,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [SITE_CONFIG.ogImage],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const whatsappUrl = buildWhatsAppUrl(
    buildServiceBookingMessage("Doorstep Fridge Checkup")
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: PATH },
        ])}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-600"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-[#0369A1] transition-colors hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800">Blog</span>
          </nav>

          <div className="max-w-3xl">
            <span className="hero-glide-1 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Fridge Care &amp; Troubleshooting Guides</span>
            </span>
            <h1 className="hero-glide-1 mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
              Kakinada Fridge Repair Blog
            </h1>
            <p className="hero-glide-2 mt-4 text-base leading-relaxed text-slate-700">
              Helpful tips on diagnosing cooling loss, ice buildup, gas refilling, and PCB issues
              for Single Door, Double Door, and Side-by-Side refrigerators.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-xs">
              <BookOpen className="mx-auto h-10 w-10 text-sky-600" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-[#0F172A]">No posts published yet</h2>
              <p className="mt-2 text-sm text-slate-600">
                New troubleshooting articles will appear here once published.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-sky-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[#0369A1]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{post.readingTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-[#0F172A] transition-colors group-hover:text-[#0369A1]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                      <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-bold text-[#0369A1] transition-transform group-hover:translate-x-0.5"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Still facing a refrigerator cooling problem?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Book a certified doorstep technician anywhere in Kakinada within 60 minutes.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
              <a
                href={SITE_CONFIG.telLink}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-slate-100"
              >
                <Phone className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
