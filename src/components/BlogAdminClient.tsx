"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  GitBranch,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  MessageSquareQuote,
  PenLine,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Trash2,
  X,
} from "lucide-react";
import {
  DEFAULT_BLOG_AUTHOR,
  DEFAULT_BLOG_CATEGORY,
  MAX_EXCERPT_LENGTH,
  MAX_TITLE_LENGTH,
  formatBlogDate,
  isValidSlug,
  slugifyTitle,
  toDateInputValue,
} from "@/lib/blog-shared";
import { MarkdownContent } from "@/components/MarkdownContent";
import { BlogMediaUploader } from "@/components/BlogMediaUploader";
import { BacklinksAdminPanel } from "@/components/BacklinksAdminPanel";
import { ReviewsAdminPanel } from "@/components/ReviewsAdminPanel";

interface RepoPostItem {
  slug: string;
  title: string;
  date: string;
  updatedAt: string | null;
  category: string;
  author: string;
  excerpt: string;
  readingTimeMinutes: number;
  sha: string;
  path: string;
  fileUrl: string | null;
}

interface RepoMeta {
  repo: string;
  branch: string;
  contentDir: string;
}

interface PublishSuccess {
  action: "created" | "updated" | "deleted";
  slug: string;
  path: string;
  branch: string;
  fileUrl: string | null;
  commitUrl: string | null;
  message: string;
}

interface DeleteTarget {
  slug: string;
  title: string;
  sha?: string;
}

interface PostSnapshot {
  title: string;
  slug: string;
  date: string;
  category: string;
  author: string;
  excerpt: string;
  content: string;
}

const SESSION_KEY = "kfc_blog_admin_secret";

export function BlogAdminClient() {
  const [secretInput, setSecretInput] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [adminSecret, setAdminSecret] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [repoMeta, setRepoMeta] = useState<RepoMeta | null>(null);
  const [activeSection, setActiveSection] = useState<"posts" | "reviews" | "backlinks">("posts");
  const [posts, setPosts] = useState<RepoPostItem[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [postLoadingSlug, setPostLoadingSlug] = useState<string | null>(null);

  // Editor state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [editingSha, setEditingSha] = useState<string | undefined>(undefined);
  const [originalSnapshot, setOriginalSnapshot] = useState<PostSnapshot | null>(null);
  const [allowSlugRename, setAllowSlugRename] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [publishedDate, setPublishedDate] = useState(() => toDateInputValue());
  const [category, setCategory] = useState(DEFAULT_BLOG_CATEGORY);
  const [author, setAuthor] = useState(DEFAULT_BLOG_AUTHOR);
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [editorTab, setEditorTab] = useState<"write" | "preview">("write");

  const [submitting, setSubmitting] = useState(false);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [publishResult, setPublishResult] = useState<PublishSuccess | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  async function fetchPostsWithSecret(secret: string): Promise<boolean> {
    setListLoading(true);
    setAuthError(null);
    try {
      const response = await fetch("/api/blog", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secret}`,
        },
        cache: "no-store",
      });
      const data = (await response.json()) as {
        posts?: RepoPostItem[];
        repo?: string;
        branch?: string;
        contentDir?: string;
        error?: string;
      };

      if (!response.ok) {
        setAuthError(data.error ?? "Unable to authenticate with the blog API.");
        return false;
      }

      setPosts(data.posts ?? []);
      if (data.repo && data.branch && data.contentDir) {
        setRepoMeta({
          repo: data.repo,
          branch: data.branch,
          contentDir: data.contentDir,
        });
      }
      return true;
    } catch {
      setAuthError("Network error while connecting to the blog API.");
      return false;
    } finally {
      setListLoading(false);
    }
  }

  useEffect(() => {
    const saved = window.sessionStorage.getItem(SESSION_KEY);
    if (!saved) return;

    let cancelled = false;
    (async () => {
      setAuthLoading(true);
      const ok = await fetchPostsWithSecret(saved);
      if (cancelled) return;
      if (ok) {
        setAdminSecret(saved);
      } else {
        window.sessionStorage.removeItem(SESSION_KEY);
      }
      setAuthLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleUnlock(event: FormEvent) {
    event.preventDefault();
    const trimmed = secretInput.trim();
    if (!trimmed) {
      setAuthError("Please enter your admin passphrase.");
      return;
    }

    setAuthLoading(true);
    const ok = await fetchPostsWithSecret(trimmed);
    setAuthLoading(false);

    if (ok) {
      setAdminSecret(trimmed);
      setSecretInput("");
      setShowSecret(false);
      window.sessionStorage.setItem(SESSION_KEY, trimmed);
    }
  }

  function handleLock() {
    setAdminSecret(null);
    setShowSecret(false);
    setActiveSection("posts");
    setPosts([]);
    setRepoMeta(null);
    setAuthError(null);
    setFormError(null);
    setPublishResult(null);
    setDeleteTarget(null);
    resetForm();
    window.sessionStorage.removeItem(SESSION_KEY);
  }

  function resetForm() {
    setEditingSlug(null);
    setEditingSha(undefined);
    setOriginalSnapshot(null);
    setAllowSlugRename(false);
    setTitle("");
    setSlug("");
    setSlugTouched(false);
    setPublishedDate(toDateInputValue());
    setCategory(DEFAULT_BLOG_CATEGORY);
    setAuthor(DEFAULT_BLOG_AUTHOR);
    setExcerpt("");
    setContent("");
    setEditorTab("write");
    setFormError(null);
  }

  function handleDiscardChanges() {
    if (!originalSnapshot) return;
    setTitle(originalSnapshot.title);
    setSlug(originalSnapshot.slug);
    setPublishedDate(originalSnapshot.date);
    setCategory(originalSnapshot.category);
    setAuthor(originalSnapshot.author);
    setExcerpt(originalSnapshot.excerpt);
    setContent(originalSnapshot.content);
    setAllowSlugRename(false);
    setFormError(null);
    setEditorTab("write");
  }

  function handleNewPost() {
    resetForm();
    setPublishResult(null);
    setDeleteTarget(null);
  }

  function handleTitleChange(nextTitle: string) {
    setTitle(nextTitle);
    if (!editingSlug && !slugTouched) {
      setSlug(slugifyTitle(nextTitle));
    }
  }

  function handleSlugChange(nextSlug: string) {
    setSlugTouched(true);
    setSlug(nextSlug.toLowerCase().replace(/[^a-z0-9-]/g, ""));
  }

  async function handleSelectPost(targetSlug: string) {
    if (!adminSecret) return;
    setPostLoadingSlug(targetSlug);
    setFormError(null);
    setPublishResult(null);
    setDeleteTarget(null);

    try {
      const response = await fetch(`/api/blog/${encodeURIComponent(targetSlug)}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${adminSecret}`,
        },
        cache: "no-store",
      });
      const data = (await response.json()) as {
        post?: {
          title: string;
          slug: string;
          date: string;
          content: string;
          excerpt: string;
          category: string;
          author: string;
          sha: string;
        };
        error?: string;
      };

      if (!response.ok || !data.post) {
        setFormError(data.error ?? "Could not load that blog post from GitHub.");
        return;
      }

      const postDate = toDateInputValue(data.post.date);
      setEditingSlug(data.post.slug);
      setEditingSha(data.post.sha);
      setAllowSlugRename(false);
      setOriginalSnapshot({
        title: data.post.title,
        slug: data.post.slug,
        date: postDate,
        category: data.post.category,
        author: data.post.author,
        excerpt: data.post.excerpt,
        content: data.post.content,
      });
      setTitle(data.post.title);
      setSlug(data.post.slug);
      setSlugTouched(true);
      setPublishedDate(postDate);
      setCategory(data.post.category);
      setAuthor(data.post.author);
      setExcerpt(data.post.excerpt);
      setContent(data.post.content);
      setEditorTab("write");
    } catch {
      setFormError("Network error while loading the selected post.");
    } finally {
      setPostLoadingSlug(null);
    }
  }

  async function handleConfirmDelete() {
    if (!adminSecret || !deleteTarget) return;

    const target = deleteTarget;
    setDeletingSlug(target.slug);
    setFormError(null);
    setPublishResult(null);

    try {
      const response = await fetch(`/api/blog/${encodeURIComponent(target.slug)}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminSecret}`,
        },
        body: JSON.stringify({
          expectedSha: target.sha,
        }),
      });

      const data = (await response.json()) as Partial<PublishSuccess> & {
        error?: string;
      };

      if (!response.ok) {
        setFormError(data.error ?? "Failed to delete post from GitHub.");
        setDeleteTarget(null);
        return;
      }

      if (editingSlug === target.slug) {
        resetForm();
      }

      setDeleteTarget(null);
      setPublishResult({
        action: "deleted",
        slug: data.slug ?? target.slug,
        path: data.path ?? `content/blog/${target.slug}.md`,
        branch: data.branch ?? repoMeta?.branch ?? "main",
        fileUrl: null,
        commitUrl: data.commitUrl ?? null,
        message:
          data.message ??
          "Post deleted from GitHub. Vercel will automatically rebuild and remove it.",
      });
      await fetchPostsWithSecret(adminSecret);
    } catch {
      setFormError("Network error while deleting the post.");
    } finally {
      setDeletingSlug(null);
    }
  }

  function handleInsertMediaMarkdown(snippet: string) {
    const textarea = textareaRef.current;
    if (!textarea || editorTab !== "write") {
      setContent((prev) => {
        const trimmedEnd = prev.trimEnd();
        return trimmedEnd ? `${trimmedEnd}\n\n${snippet}\n` : `${snippet}\n`;
      });
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const before = content.slice(0, start);
    const after = content.slice(end);
    const prefix = before.length === 0 ? "" : before.endsWith("\n\n") ? "" : before.endsWith("\n") ? "\n" : "\n\n";
    const suffix = after.length === 0 ? "\n" : after.startsWith("\n\n") ? "" : after.startsWith("\n") ? "\n" : "\n\n";
    const inserted = `${prefix}${snippet}${suffix}`;
    setContent(`${before}${inserted}${after}`);

    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + inserted.length;
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  function insertSnippet(before: string, after = "", placeholder = "") {
    const textarea = textareaRef.current;
    if (!textarea) {
      setContent((prev) => `${prev}${prev ? "\n" : ""}${before}${placeholder}${after}`);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    const nextValue = content.slice(0, start) + before + selected + after + content.slice(end);
    setContent(nextValue);

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorStart = start + before.length;
      const cursorEnd = cursorStart + selected.length;
      textarea.setSelectionRange(cursorStart, cursorEnd);
    });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!adminSecret) return;

    const cleanTitle = title.trim();
    const cleanSlug =
      editingSlug && !allowSlugRename
        ? editingSlug
        : slug.trim().toLowerCase();
    const cleanContent = content.trim();

    if (!cleanTitle) {
      setFormError("Please enter a post title.");
      return;
    }
    if (!isValidSlug(cleanSlug)) {
      setFormError(
        "Slug must contain only lowercase letters, numbers, and single hyphens (e.g. fridge-not-cooling-fix)."
      );
      return;
    }
    if (!cleanContent) {
      setFormError("Please write your blog content in Markdown.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setPublishResult(null);

    try {
      const endpoint = editingSlug
        ? `/api/blog/${encodeURIComponent(editingSlug)}`
        : "/api/blog";
      const method = editingSlug ? "PUT" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminSecret}`,
        },
        body: JSON.stringify({
          title: cleanTitle,
          slug: editingSlug ?? cleanSlug,
          ...(editingSlug && allowSlugRename && cleanSlug !== editingSlug
            ? { newSlug: cleanSlug }
            : {}),
          content: cleanContent,
          date: publishedDate || undefined,
          excerpt: excerpt.trim() || undefined,
          category: category.trim() || DEFAULT_BLOG_CATEGORY,
          author: author.trim() || DEFAULT_BLOG_AUTHOR,
          expectedSha: editingSha,
        }),
      });

      const data = (await response.json()) as Partial<PublishSuccess> & {
        sha?: string;
        error?: string;
      };

      if (!response.ok) {
        setFormError(data.error ?? "Failed to commit post to GitHub.");
        return;
      }

      const result: PublishSuccess = {
        action: data.action ?? (editingSlug ? "updated" : "created"),
        slug: data.slug ?? cleanSlug,
        path: data.path ?? `content/blog/${cleanSlug}.md`,
        branch: data.branch ?? repoMeta?.branch ?? "main",
        fileUrl: data.fileUrl ?? null,
        commitUrl: data.commitUrl ?? null,
        message:
          data.message ??
          "Post saved to GitHub. Vercel will automatically rebuild and redeploy.",
      };

      setPublishResult(result);
      setEditingSlug(result.slug);
      setEditingSha(data.sha);
      setSlug(result.slug);
      setAllowSlugRename(false);
      const savedDate = publishedDate || toDateInputValue();
      setOriginalSnapshot({
        title: cleanTitle,
        slug: result.slug,
        date: savedDate,
        category: category.trim() || DEFAULT_BLOG_CATEGORY,
        author: author.trim() || DEFAULT_BLOG_AUTHOR,
        excerpt: excerpt.trim(),
        content: cleanContent,
      });
      setPublishedDate(savedDate);
      await fetchPostsWithSecret(adminSecret);
    } catch {
      setFormError("Network error while submitting the post.");
    } finally {
      setSubmitting(false);
    }
  }

  const slugValid = slug.length === 0 ? true : isValidSlug(slug);
  const hasUnsavedChanges = Boolean(
    editingSlug &&
      originalSnapshot &&
      (title !== originalSnapshot.title ||
        slug !== originalSnapshot.slug ||
        publishedDate !== originalSnapshot.date ||
        category !== originalSnapshot.category ||
        author !== originalSnapshot.author ||
        excerpt !== originalSnapshot.excerpt ||
        content !== originalSnapshot.content)
  );

  if (!adminSecret) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#0369A1]">
            <KeyRound className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-black tracking-tight text-[#0F172A]">
            Blog Publishing Admin
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Enter your <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">BLOG_ADMIN_SECRET</code>{" "}
            passphrase to create or update Markdown blog posts directly in GitHub. Your GitHub token
            stays strictly on the server via Vercel Environment Variables.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-secret-input"
                className="block text-sm font-bold text-slate-800"
              >
                Admin Passphrase
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-secret-input"
                  type={showSecret ? "text" : "password"}
                  autoComplete="current-password"
                  value={secretInput}
                  onChange={(e) => setSecretInput(e.target.value)}
                  placeholder="Enter BLOG_ADMIN_SECRET"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                />
                <button
                  type="button"
                  onClick={() => setShowSecret((prev) => !prev)}
                  aria-label={showSecret ? "Hide passphrase" : "Show passphrase"}
                  aria-pressed={showSecret}
                  className="absolute inset-y-0 right-0 flex items-center justify-center rounded-r-xl px-3 text-slate-500 transition hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                >
                  {showSecret ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {authError ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={authLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {authLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Verifying…</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Unlock Blog Editor</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#0F172A]">
            GitHub Markdown Blog CMS
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-600">
            {repoMeta ? (
              <>
                <span className="inline-flex items-center gap-1">
                  <GitBranch className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                  <span>
                    {repoMeta.repo} ({repoMeta.branch})
                  </span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                  <span>{repoMeta.contentDir}</span>
                </span>
              </>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <span>View Live Blog</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => adminSecret && fetchPostsWithSecret(adminSecret)}
            disabled={listLoading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${listLoading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-200"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Admin sections"
        className="mt-5 inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeSection === "posts"}
          onClick={() => setActiveSection("posts")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
            activeSection === "posts"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
          }`}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Blog Posts</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeSection === "reviews"}
          onClick={() => setActiveSection("reviews")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
            activeSection === "reviews"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
          }`}
        >
          <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Customer Reviews &amp; Ratings</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeSection === "backlinks"}
          onClick={() => setActiveSection("backlinks")}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition ${
            activeSection === "backlinks"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]"
          }`}
        >
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Footer Backlinks</span>
        </button>
      </div>

      {activeSection === "reviews" ? (
        <ReviewsAdminPanel adminSecret={adminSecret} />
      ) : activeSection === "backlinks" ? (
        <BacklinksAdminPanel adminSecret={adminSecret} />
      ) : (
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between gap-2 pb-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                Repository Posts ({posts.length})
              </h2>
              <button
                type="button"
                onClick={handleNewPost}
                className="inline-flex items-center gap-1 rounded-lg bg-[#0369A1] px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0284C7]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>New Post</span>
              </button>
            </div>

            {listLoading && posts.length === 0 ? (
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Loading posts from GitHub…</span>
              </div>
            ) : posts.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-600">
                No Markdown files found in{" "}
                <code className="font-mono">{repoMeta?.contentDir ?? "content/blog"}</code> yet.
                Publish your first post using the form.
              </p>
            ) : (
              <ul className="max-h-[560px] space-y-2 overflow-y-auto pr-1">
                {posts.map((post) => {
                  const isSelected = editingSlug === post.slug;
                  const isLoading = postLoadingSlug === post.slug;
                  const isDeleting = deletingSlug === post.slug;
                  return (
                    <li
                      key={post.slug}
                      className={`group flex items-stretch gap-1 rounded-xl border transition ${
                        isSelected
                          ? "border-[#0284C7] bg-sky-50/70"
                          : "border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectPost(post.slug)}
                        disabled={isLoading || isDeleting}
                        className="min-w-0 flex-1 p-3 text-left disabled:opacity-60"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="line-clamp-2 text-sm font-bold text-[#0F172A]">
                            {post.title}
                          </span>
                          {isLoading ? (
                            <Loader2
                              className="h-4 w-4 shrink-0 animate-spin text-[#0369A1]"
                              aria-hidden="true"
                            />
                          ) : null}
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                          <span className="truncate font-mono">{post.slug}.md</span>
                          <span className="shrink-0">{formatBlogDate(post.date)}</span>
                        </div>
                      </button>
                      <div className="flex shrink-0 items-center border-l border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleSelectPost(post.slug)}
                          disabled={isLoading || isDeleting || submitting}
                          aria-label={`Edit ${post.title}`}
                          title="Edit post"
                          className={`flex h-full items-center justify-center px-2.5 transition disabled:opacity-50 ${
                            isSelected
                              ? "bg-sky-100 text-[#0369A1]"
                              : "text-slate-500 hover:bg-sky-50 hover:text-[#0369A1]"
                          }`}
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({
                              slug: post.slug,
                              title: post.title,
                              sha: post.sha,
                            })
                          }
                          disabled={isDeleting || submitting}
                          aria-label={`Delete ${post.title}`}
                          title="Delete post"
                          className="flex h-full items-center justify-center rounded-r-xl px-2.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          {isDeleting ? (
                            <Loader2 className="h-4 w-4 animate-spin text-red-600" aria-hidden="true" />
                          ) : (
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>

        <section className="lg:col-span-8">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#0F172A]">
                  {editingSlug ? `Editing: ${editingSlug}.md` : "Create New Blog Post"}
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Submits directly to GitHub via{" "}
                  <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px]">
                    PUT / DELETE /repos/&#123;owner&#125;/&#123;repo&#125;/contents/&#123;path&#125;
                  </code>{" "}
                  through your secured server API route.
                </p>
              </div>
              {editingSlug ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
                    {hasUnsavedChanges ? "Unsaved Changes" : "Editing"}
                  </span>
                  <Link
                    href={`/blog/${editingSlug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    <span>View Live</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {hasUnsavedChanges ? (
                    <button
                      type="button"
                      onClick={handleDiscardChanges}
                      disabled={submitting}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Discard</span>
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleNewPost}
                    disabled={submitting}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cancel</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({
                        slug: editingSlug,
                        title: title.trim() || editingSlug,
                        sha: editingSha,
                      })
                    }
                    disabled={deletingSlug === editingSlug || submitting}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              ) : (
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                  New Post
                </span>
              )}
            </div>

            {deleteTarget ? (
              <div
                role="alertdialog"
                aria-labelledby="delete-confirm-title"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-950"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p id="delete-confirm-title" className="font-bold text-red-900">
                      Delete &ldquo;{deleteTarget.title}&rdquo;?
                    </p>
                    <p className="mt-0.5 text-xs text-red-800">
                      This will remove{" "}
                      <code className="font-mono">
                        {repoMeta?.contentDir ?? "content/blog"}/{deleteTarget.slug}.md
                      </code>{" "}
                      from GitHub and trigger a Vercel rebuild.
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(null)}
                      disabled={deletingSlug === deleteTarget.slug}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmDelete}
                      disabled={deletingSlug === deleteTarget.slug}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
                    >
                      {deletingSlug === deleteTarget.slug ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          <span>Deleting…</span>
                        </>
                      ) : (
                        <>
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Confirm Delete</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {publishResult ? (
              <div
                role="status"
                className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">
                      {publishResult.action === "created"
                        ? "Post Created"
                        : publishResult.action === "updated"
                          ? "Post Updated"
                          : "Post Deleted"}{" "}
                      on{" "}
                      <code className="font-mono text-xs">{publishResult.branch}</code>
                    </p>
                    <p className="mt-1 text-xs text-emerald-900">{publishResult.message}</p>
                    <p className="mt-1.5 font-mono text-xs text-emerald-900">
                      {publishResult.path}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold">
                      {publishResult.commitUrl ? (
                        <a
                          href={publishResult.commitUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                        >
                          <span>View Commit</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {publishResult.fileUrl ? (
                        <a
                          href={publishResult.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                        >
                          <span>View Markdown File</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {publishResult.action !== "deleted" ? (
                        <span className="text-emerald-800">
                          Live URL after deploy: /blog/{publishResult.slug}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {formError ? (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            ) : null}

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="blog-title" className="block text-sm font-bold text-slate-800">
                    Title <span className="text-red-600">*</span>
                  </label>
                  <span className="text-xs text-slate-500">
                    {title.length}/{MAX_TITLE_LENGTH}
                  </span>
                </div>
                <input
                  id="blog-title"
                  type="text"
                  required
                  maxLength={MAX_TITLE_LENGTH}
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Why Your Fridge Is Not Cooling in Summer (Quick Checks)"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="blog-slug" className="block text-sm font-bold text-slate-800">
                      Slug <span className="text-red-600">*</span>
                    </label>
                    {editingSlug ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (allowSlugRename) {
                            setSlug(editingSlug);
                            setAllowSlugRename(false);
                          } else {
                            setAllowSlugRename(true);
                          }
                        }}
                        className="text-xs font-bold text-[#0369A1] hover:underline"
                      >
                        {allowSlugRename ? "Keep original slug" : "Rename slug"}
                      </button>
                    ) : null}
                  </div>
                  <input
                    id="blog-slug"
                    type="text"
                    required
                    readOnly={Boolean(editingSlug && !allowSlugRename)}
                    value={slug}
                    onChange={(e) => handleSlugChange(e.target.value)}
                    placeholder="fridge-not-cooling-summer-tips"
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 font-mono text-sm shadow-xs outline-none transition ${
                      editingSlug && !allowSlugRename
                        ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-600"
                        : slugValid
                          ? "border-slate-300 bg-white text-[#0F172A] focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                          : "border-red-300 bg-red-50 text-red-900 focus:border-red-500"
                    }`}
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    {editingSlug && !allowSlugRename
                      ? `URL: /blog/${editingSlug} — click "Rename slug" to change the file name & URL.`
                      : editingSlug && allowSlugRename && slug !== editingSlug
                        ? slugValid
                          ? `Will rename ${editingSlug}.md → ${slug}.md on save.`
                          : "Use lowercase letters, numbers, and single hyphens only."
                        : slugValid
                          ? `URL: /blog/${slug || "your-post-slug"}`
                          : "Use lowercase letters, numbers, and single hyphens only."}
                  </p>
                </div>

                <div>
                  <label htmlFor="blog-date" className="block text-sm font-bold text-slate-800">
                    Published Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="blog-date"
                    type="date"
                    required
                    value={publishedDate}
                    onChange={(e) => setPublishedDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Shown on the blog listing and post page (UTC date).
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="blog-category" className="block text-sm font-bold text-slate-800">
                    Category
                  </label>
                  <input
                    id="blog-category"
                    type="text"
                    maxLength={60}
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Fridge Repair Tips"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div>
                  <label htmlFor="blog-author" className="block text-sm font-bold text-slate-800">
                    Author
                  </label>
                  <input
                    id="blog-author"
                    type="text"
                    maxLength={80}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Kakinada Fridge Care"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="blog-excerpt"
                    className="block text-sm font-bold text-slate-800"
                  >
                    Excerpt (SEO Summary)
                  </label>
                  <span className="text-xs text-slate-500">
                    {excerpt.length}/{MAX_EXCERPT_LENGTH}
                  </span>
                </div>
                <input
                  id="blog-excerpt"
                  type="text"
                  maxLength={MAX_EXCERPT_LENGTH}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Optional — auto-generated from content if left blank"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <BlogMediaUploader
                adminSecret={adminSecret}
                onInsertMarkdown={handleInsertMediaMarkdown}
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="blog-content" className="block text-sm font-bold text-slate-800">
                    Content (Markdown) <span className="text-red-600">*</span>
                  </label>
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setEditorTab("write")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                        editorTab === "write"
                          ? "bg-white text-[#0F172A] shadow-xs"
                          : "text-slate-600 hover:text-[#0F172A]"
                      }`}
                    >
                      <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Write</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorTab("preview")}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition ${
                        editorTab === "preview"
                          ? "bg-white text-[#0F172A] shadow-xs"
                          : "text-slate-600 hover:text-[#0F172A]"
                      }`}
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>

                {editorTab === "write" ? (
                  <>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 rounded-t-xl border border-b-0 border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-700">
                      <button
                        type="button"
                        onClick={() => insertSnippet("## ", "", "Section Heading")}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 hover:bg-slate-100"
                      >
                        H2
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("### ", "", "Subheading")}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 hover:bg-slate-100"
                      >
                        H3
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("**", "**", "bold text")}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 hover:bg-slate-100"
                      >
                        Bold
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("- ", "", "List item")}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 hover:bg-slate-100"
                      >
                        Bullet
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("> ", "", "Helpful tip")}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 hover:bg-slate-100"
                      >
                        Quote
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          insertSnippet("[", "](/contact)", "Book doorstep checkup")
                        }
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 hover:bg-slate-100"
                      >
                        Link
                      </button>
                    </div>
                    <textarea
                      id="blog-content"
                      ref={textareaRef}
                      required
                      rows={16}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder={"## Common Causes\n\nWrite your guide in Markdown…\n\n- Check the thermostat setting\n- Clean the condenser coils"}
                      className="w-full rounded-b-xl border border-slate-300 bg-white px-3.5 py-3 font-mono text-sm leading-6 text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                    />
                  </>
                ) : (
                  <div className="mt-1.5 min-h-[380px] rounded-xl border border-slate-300 bg-slate-50/50 p-5 sm:p-6">
                    {content.trim() ? (
                      <MarkdownContent content={content} />
                    ) : (
                      <p className="text-sm text-slate-500">
                        Switch to Write and add Markdown content to see a live preview.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <p className="text-xs text-slate-500">
                Commits directly to{" "}
                <code className="font-mono">
                  {repoMeta?.contentDir ?? "content/blog"}/{slug || "slug"}.md
                </code>
              </p>
              <button
                type="submit"
                disabled={submitting || !slugValid}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Committing to GitHub…</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>{editingSlug ? "Save Changes" : "Publish Post to GitHub"}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
      )}
    </div>
  );
}
