import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Phone, User } from "lucide-react";
import { SITE_CONFIG, buildServiceBookingMessage, buildWhatsAppUrl } from "@/config/site";
import { formatBlogDate, getAllPostSlugs, getPostBySlug } from "@/lib/blog";
import { buildBlogPostSchema, buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { MarkdownContent } from "@/components/MarkdownContent";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const path = `/blog/${post.slug}`;
  const ogImages = post.coverImage
    ? [
        {
          url: post.coverImage.src,
          width: 1280,
          height: 720,
          alt: post.coverImage.alt || post.title,
        },
      ]
    : [SITE_CONFIG.ogImage];
  const twitterImage = post.coverImage ? post.coverImage.src : SITE_CONFIG.ogImage.url;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      modifiedTime:
        post.updatedAt && new Date(post.updatedAt) >= new Date(post.date)
          ? post.updatedAt
          : post.date,
      authors: [post.author],
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [twitterImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const path = `/blog/${post.slug}`;
  const whatsappUrl = buildWhatsAppUrl(
    buildServiceBookingMessage(`General Fridge Checkup (Guide: ${post.title})`)
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ])}
      />
      <JsonLd data={buildBlogPostSchema(post, path)} />

      <article className="pb-16">
        <header className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-10 sm:py-14">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600"
            >
              <Link
                href="/"
                className="text-[#0369A1] transition-colors hover:text-[#0F172A]"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-[#0369A1] transition-colors hover:text-[#0F172A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Blog</span>
              </Link>
              <span aria-hidden="true">/</span>
              <span className="truncate text-slate-800">{post.category}</span>
            </nav>

            <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              {post.category}
            </span>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-700">{post.excerpt}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                <span>{post.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                <span>{post.readingTimeMinutes} min read</span>
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
            <MarkdownContent content={post.content} />
          </div>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-[#0F172A] p-6 text-white shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">
                Need a fridge technician in Kakinada?
              </h2>
              <p className="mt-1.5 text-sm text-slate-300">
                {SITE_CONFIG.operatorName} connects you with independent local technicians for{" "}
                <Link href="/" className="font-semibold text-sky-300 underline underline-offset-2">
                  fridge repair in Kakinada
                </Link>
                . Confirm availability and inspection charges directly.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
              <a
                href={SITE_CONFIG.telLink}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-slate-100"
              >
                <Phone className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                <span>Call {SITE_CONFIG.displayPhone}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send Request on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
