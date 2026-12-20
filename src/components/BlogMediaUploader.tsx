"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Film,
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  Plus,
  Upload,
} from "lucide-react";
import {
  MAX_MEDIA_BYTES,
  MEDIA_ACCEPT_ATTR,
  buildAltTextFromFilename,
  formatBytes,
  getMediaKindFromFilename,
  type MediaKind,
} from "@/lib/media-shared";

interface UploadedMediaItem {
  name: string;
  path: string;
  publicUrl: string;
  kind: MediaKind;
  size: number;
  sha: string;
  fileUrl: string | null;
  markdownSnippet: string;
  commitUrl?: string | null;
}

interface BlogMediaUploaderProps {
  adminSecret: string;
  onInsertMarkdown: (snippet: string) => void;
}

export function BlogMediaUploader({
  adminSecret,
  onInsertMarkdown,
}: BlogMediaUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedKind, setSelectedKind] = useState<MediaKind | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [altText, setAltText] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [lastUploaded, setLastUploaded] = useState<UploadedMediaItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [libraryOpen, setLibraryOpen] = useState(false);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [libraryItems, setLibraryItems] = useState<UploadedMediaItem[]>([]);
  const [libraryError, setLibraryError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function applySelectedFile(file: File | null) {
    setUploadError(null);
    setLastUploaded(null);

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }

    if (!file) {
      setSelectedFile(null);
      setSelectedKind(null);
      return;
    }

    const kind = getMediaKindFromFilename(file.name);
    if (!kind) {
      setSelectedFile(null);
      setSelectedKind(null);
      setUploadError(
        "Unsupported file format. Please choose JPG, PNG, WebP, GIF, AVIF, MP4, WebM, or MOV."
      );
      return;
    }

    if (file.size === 0) {
      setSelectedFile(null);
      setSelectedKind(null);
      setUploadError("The selected file is empty.");
      return;
    }

    if (file.size > MAX_MEDIA_BYTES) {
      setSelectedFile(null);
      setSelectedKind(null);
      setUploadError(
        `File is ${formatBytes(file.size)}. Maximum direct upload size is ${formatBytes(
          MAX_MEDIA_BYTES
        )}. For larger videos, compress them or paste a YouTube/external video URL.`
      );
      return;
    }

    setSelectedFile(file);
    setSelectedKind(kind);
    setPreviewUrl(URL.createObjectURL(file));
    setAltText(buildAltTextFromFilename(file.name));
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    applySelectedFile(file);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    applySelectedFile(file);
  }

  async function fetchLibrary() {
    setLibraryLoading(true);
    setLibraryError(null);
    try {
      const response = await fetch("/api/blog/media", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${adminSecret}`,
        },
        cache: "no-store",
      });
      const data = (await response.json()) as {
        media?: UploadedMediaItem[];
        error?: string;
      };
      if (!response.ok) {
        setLibraryError(data.error ?? "Unable to load uploaded media.");
        return;
      }
      setLibraryItems(data.media ?? []);
    } catch {
      setLibraryError("Network error while loading uploaded media.");
    } finally {
      setLibraryLoading(false);
    }
  }

  function handleToggleLibrary() {
    const next = !libraryOpen;
    setLibraryOpen(next);
    if (next && libraryItems.length === 0) {
      void fetchLibrary();
    }
  }

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  }

  async function handleUpload() {
    if (!selectedFile) return;

    setUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      if (altText.trim()) {
        formData.append("alt", altText.trim());
      }

      const response = await fetch("/api/blog/media", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${adminSecret}`,
        },
        body: formData,
      });

      const data = (await response.json()) as Partial<UploadedMediaItem> & {
        error?: string;
      };

      if (!response.ok || !data.publicUrl || !data.markdownSnippet) {
        setUploadError(data.error ?? "Media upload failed.");
        return;
      }

      const uploaded: UploadedMediaItem = {
        name: data.name ?? selectedFile.name,
        path: data.path ?? "",
        publicUrl: data.publicUrl,
        kind: data.kind ?? selectedKind ?? "image",
        size: data.size ?? selectedFile.size,
        sha: data.sha ?? "",
        fileUrl: data.fileUrl ?? null,
        commitUrl: data.commitUrl ?? null,
        markdownSnippet: data.markdownSnippet,
      };

      setLastUploaded(uploaded);
      onInsertMarkdown(uploaded.markdownSnippet);
      setLibraryItems((prev) => [uploaded, ...prev]);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setSelectedFile(null);
      setSelectedKind(null);
    } catch {
      setUploadError("Network error while uploading media to GitHub.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-[#0369A1]">
            <ImageIcon className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#0F172A]">
              Media Upload (Images &amp; Videos)
            </h3>
            <p className="text-[11px] text-slate-500">
              JPG, PNG, WebP, GIF, AVIF, MP4, WebM, MOV • Max 4 MB (commits to{" "}
              <code className="font-mono">public/media/blog/</code>)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleLibrary}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
        >
          <FolderOpen className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
          <span>{libraryOpen ? "Hide Library" : "Media Library"}</span>
        </button>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`mt-3 rounded-xl border-2 border-dashed p-4 text-center transition ${
          dragActive
            ? "border-[#0284C7] bg-sky-50"
            : "border-slate-300 bg-white hover:border-sky-300"
        }`}
      >
        <input
          ref={fileInputRef}
          id="blog-media-input"
          type="file"
          accept={MEDIA_ACCEPT_ATTR}
          onChange={handleFileChange}
          className="sr-only"
        />
        <label
          htmlFor="blog-media-input"
          className="flex cursor-pointer flex-col items-center justify-center gap-1.5"
        >
          <div className="flex items-center gap-2 text-[#0369A1]">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
            <Film className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-bold text-slate-800">
            Click to choose an image or video, or drag &amp; drop here
          </span>
          <span className="text-[11px] text-slate-500">
            Auto-inserts Markdown into your post after uploading to GitHub
          </span>
        </label>
      </div>

      {selectedFile ? (
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            {previewUrl ? (
              selectedKind === "video" ? (
                <video
                  src={previewUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-28 w-full shrink-0 rounded-lg border border-slate-200 bg-black object-contain sm:w-44"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt={altText || selectedFile.name}
                  className="h-28 w-full shrink-0 rounded-lg border border-slate-200 object-cover sm:w-44"
                />
              )
            ) : null}

            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="truncate font-bold text-[#0F172A]">
                  {selectedFile.name}
                </span>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
                  {selectedKind === "video" ? "Video" : "Image"} •{" "}
                  {formatBytes(selectedFile.size)}
                </span>
              </div>

              <div>
                <label
                  htmlFor="blog-media-alt"
                  className="block text-[11px] font-bold text-slate-700"
                >
                  Alt Text / Video Caption
                </label>
                <input
                  id="blog-media-alt"
                  type="text"
                  maxLength={140}
                  value={altText}
                  onChange={(e) => setAltText(e.target.value)}
                  placeholder="Describe the image or video"
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#0F172A] outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={uploading}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0369A1] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#0284C7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>Uploading to GitHub…</span>
                    </>
                  ) : (
                    <>
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Upload &amp; Insert</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    applySelectedFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  disabled={uploading}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {uploadError ? (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" aria-hidden="true" />
          <span>{uploadError}</span>
        </div>
      ) : null}

      {lastUploaded ? (
        <div
          role="status"
          className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950"
        >
          <div className="flex items-start gap-2">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-bold">
                {lastUploaded.kind === "video" ? "Video" : "Image"} uploaded and inserted into
                your post!
              </p>
              <code className="mt-1 block truncate rounded bg-white/80 px-2 py-1 font-mono text-[11px] text-emerald-900 ring-1 ring-emerald-200">
                {lastUploaded.markdownSnippet}
              </code>
              <p className="mt-1 text-[11px] text-emerald-800">
                Note: Live preview at <code className="font-mono">{lastUploaded.publicUrl}</code>{" "}
                will appear once Vercel finishes rebuilding from <code className="font-mono">main</code>.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2.5 font-bold">
                <button
                  type="button"
                  onClick={() => onInsertMarkdown(lastUploaded.markdownSnippet)}
                  className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  <span>Insert Again</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void handleCopy(lastUploaded.name, lastUploaded.markdownSnippet)
                  }
                  className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                >
                  {copiedKey === lastUploaded.name ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy Markdown</span>
                    </>
                  )}
                </button>
                {lastUploaded.commitUrl ? (
                  <a
                    href={lastUploaded.commitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                  >
                    <span>View Commit</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {libraryOpen ? (
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between gap-2 pb-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              Uploaded Media ({libraryItems.length})
            </h4>
            <button
              type="button"
              onClick={() => void fetchLibrary()}
              disabled={libraryLoading}
              className="text-[11px] font-bold text-[#0369A1] hover:underline disabled:opacity-60"
            >
              {libraryLoading ? "Loading…" : "Refresh"}
            </button>
          </div>

          {libraryError ? (
            <p className="text-xs text-red-700">{libraryError}</p>
          ) : libraryLoading && libraryItems.length === 0 ? (
            <div className="flex items-center justify-center gap-2 py-4 text-xs text-slate-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              <span>Loading uploaded media from GitHub…</span>
            </div>
          ) : libraryItems.length === 0 ? (
            <p className="py-3 text-center text-xs text-slate-500">
              No media uploaded to <code className="font-mono">public/media/blog/</code> yet.
            </p>
          ) : (
            <ul className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
              {libraryItems.map((item) => (
                <li
                  key={item.path}
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-2.5 py-2 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    {item.kind === "video" ? (
                      <Film className="h-4 w-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
                    ) : (
                      <ImageIcon className="h-4 w-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] font-semibold text-slate-800">
                        {item.name}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {item.kind.toUpperCase()} • {formatBytes(item.size)}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onInsertMarkdown(item.markdownSnippet)}
                      className="rounded-md bg-[#0369A1] px-2 py-1 text-[11px] font-bold text-white transition hover:bg-[#0284C7]"
                    >
                      Insert
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopy(item.path, item.markdownSnippet)}
                      aria-label={`Copy Markdown for ${item.name}`}
                      className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 transition hover:bg-slate-100"
                    >
                      {copiedKey === item.path ? (
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
