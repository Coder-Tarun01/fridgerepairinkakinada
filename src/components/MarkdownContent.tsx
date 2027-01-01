import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { isVideoMediaUrl } from "@/lib/media-shared";

const MARKDOWN_COMPONENTS: Components = {
  h1: ({ children }) => (
    <h2 className="mt-10 text-2xl font-black tracking-tight text-[#0F172A] sm:text-3xl">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="mt-10 border-b border-slate-200 pb-2 text-2xl font-extrabold tracking-tight text-[#0F172A]">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-7 text-xl font-bold tracking-tight text-[#0F172A]">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-5 text-base font-bold text-[#0F172A]">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-base leading-7 text-slate-700">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-slate-700 marker:text-[#0284C7]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-slate-700 marker:font-semibold marker:text-[#0369A1]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 rounded-r-xl border-l-4 border-[#0284C7] bg-sky-50/70 px-5 py-3 text-slate-800 [&>p]:mt-0">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => {
    const safeHref = href ?? "";
    const isExternal = /^https?:\/\//i.test(safeHref);
    return (
      <a
        href={safeHref}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="font-semibold text-[#0369A1] underline decoration-sky-300 underline-offset-2 transition-colors hover:text-[#0F172A]"
      >
        {children}
      </a>
    );
  },
  strong: ({ children }) => (
    <strong className="font-bold text-[#0F172A]">{children}</strong>
  ),
  hr: () => <hr className="my-8 border-slate-200" />,
  code: ({ className, children }) => {
    const isBlock = Boolean(className?.includes("language-"));
    if (isBlock) {
      return (
        <code className="block font-mono text-sm leading-6 text-slate-100">
          {children}
        </code>
      );
    }
    return (
      <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm font-medium text-[#0F172A]">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-2xl border border-slate-800 bg-[#0F172A] p-4 shadow-xs">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-700">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-slate-100 text-slate-700">{children}</tbody>
  ),
  th: ({ children }) => <th className="px-4 py-3">{children}</th>,
  td: ({ children }) => <td className="px-4 py-3 align-top">{children}</td>,
  img: ({ src, alt }) => {
    const mediaSrc = typeof src === "string" ? src : "";
    if (!mediaSrc) return null;

    if (isVideoMediaUrl(mediaSrc)) {
      return (
        <figure className="my-6">
          <video
            src={mediaSrc}
            controls
            playsInline
            preload="metadata"
            aria-label={alt ?? "Blog video"}
            className="max-h-[520px] w-full rounded-2xl border border-slate-200 bg-black shadow-xs"
          >
            Your browser does not support embedded video playback.
          </video>
          {alt ? (
            <figcaption className="mt-2 text-center text-xs font-medium text-slate-500">
              {alt}
            </figcaption>
          ) : null}
        </figure>
      );
    }

    return (
      <figure className="my-6">
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mediaSrc}
            alt={alt ?? ""}
            width={1280}
            height={720}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        {alt ? (
          <figcaption className="mt-2 text-center text-xs font-medium text-slate-500">
            {alt}
          </figcaption>
        ) : null}
      </figure>
    );
  },
};

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="max-w-none [&>*:first-child]:mt-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN_COMPONENTS}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
