"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  Link2,
  Loader2,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import {
  BACKLINKS_FILE_PATH,
  MAX_BACKLINK_LABEL_LENGTH,
  MAX_BACKLINK_URL_LENGTH,
  MAX_BACKLINKS,
  validateBacklinksList,
  type BacklinkItem,
} from "@/lib/backlinks-shared";

interface BacklinksAdminPanelProps {
  adminSecret: string;
}

interface SaveResult {
  path: string;
  branch: string;
  commitUrl: string | null;
  fileUrl: string | null;
  message: string;
}

export function BacklinksAdminPanel({ adminSecret }: BacklinksAdminPanelProps) {
  const [items, setItems] = useState<BacklinkItem[]>([]);
  const [originalItems, setOriginalItems] = useState<BacklinkItem[]>([]);
  const [sha, setSha] = useState<string | null>(null);
  const [branch, setBranch] = useState<string>("main");
  const [filePath, setFilePath] = useState<string>(BACKLINKS_FILE_PATH);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveResult, setSaveResult] = useState<SaveResult | null>(null);

  const loadBacklinks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/backlinks", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${adminSecret}`,
        },
        cache: "no-store",
      });
      const data = (await response.json()) as {
        backlinks?: BacklinkItem[];
        sha?: string | null;
        branch?: string;
        path?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Failed to load backlinks from GitHub.");
        return;
      }

      const loaded = data.backlinks ?? [];
      setItems(loaded);
      setOriginalItems(loaded);
      setSha(data.sha ?? null);
      if (data.branch) setBranch(data.branch);
      if (data.path) setFilePath(data.path);
    } catch {
      setError("Network error while loading backlinks.");
    } finally {
      setLoading(false);
    }
  }, [adminSecret]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/backlinks", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${adminSecret}`,
          },
          cache: "no-store",
        });
        const data = (await response.json()) as {
          backlinks?: BacklinkItem[];
          sha?: string | null;
          branch?: string;
          path?: string;
          error?: string;
        };

        if (cancelled) return;

        if (!response.ok) {
          setError(data.error ?? "Failed to load backlinks from GitHub.");
          return;
        }

        const loaded = data.backlinks ?? [];
        setItems(loaded);
        setOriginalItems(loaded);
        setSha(data.sha ?? null);
        if (data.branch) setBranch(data.branch);
        if (data.path) setFilePath(data.path);
      } catch {
        if (!cancelled) {
          setError("Network error while loading backlinks.");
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

  const hasUnsavedChanges =
    JSON.stringify(items) !== JSON.stringify(originalItems);

  function handleUpdate(index: number, field: keyof BacklinkItem, value: string) {
    setSaveResult(null);
    setError(null);
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  function handleAdd() {
    if (items.length >= MAX_BACKLINKS) return;
    setSaveResult(null);
    setError(null);
    setItems((prev) => [...prev, { label: "", href: "https://" }]);
  }

  function handleRemove(index: number) {
    setSaveResult(null);
    setError(null);
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function handleMove(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setSaveResult(null);
    setItems((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
  }

  function handleDiscard() {
    setItems(originalItems);
    setError(null);
    setSaveResult(null);
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    const validation = validateBacklinksList(items);
    if (!validation.ok) {
      setError(validation.error);
      return;
    }

    setSaving(true);
    setError(null);
    setSaveResult(null);

    try {
      const response = await fetch("/api/backlinks", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminSecret}`,
        },
        body: JSON.stringify({
          backlinks: validation.data,
          expectedSha: sha ?? undefined,
        }),
      });

      const data = (await response.json()) as {
        backlinks?: BacklinkItem[];
        sha?: string;
        path?: string;
        branch?: string;
        commitUrl?: string | null;
        fileUrl?: string | null;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Failed to save backlinks to GitHub.");
        return;
      }

      const saved = data.backlinks ?? validation.data;
      setItems(saved);
      setOriginalItems(saved);
      if (data.sha) setSha(data.sha);
      if (data.branch) setBranch(data.branch);
      if (data.path) setFilePath(data.path);
      setSaveResult({
        path: data.path ?? filePath,
        branch: data.branch ?? branch,
        commitUrl: data.commitUrl ?? null,
        fileUrl: data.fileUrl ?? null,
        message:
          data.message ??
          "Footer backlinks updated on GitHub. Vercel will automatically rebuild and redeploy.",
      });
    } catch {
      setError("Network error while saving backlinks.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
    >
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0369A1]">
            <Link2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">
              Footer Partner Backlinks
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Manage the links shown under &ldquo;Our Other Kakinada Services&rdquo; in the site
              footer. Saved directly to{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px]">
                {filePath}
              </code>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasUnsavedChanges ? (
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
              Unsaved Changes
            </span>
          ) : null}
          {hasUnsavedChanges ? (
            <button
              type="button"
              onClick={handleDiscard}
              disabled={saving}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Discard</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => void loadBacklinks()}
            disabled={loading || saving}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleAdd}
            disabled={saving || items.length >= MAX_BACKLINKS}
            className="inline-flex items-center gap-1 rounded-lg bg-[#0369A1] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#0284C7] disabled:opacity-60"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Backlink</span>
          </button>
        </div>
      </div>

      {saveResult ? (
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
                Backlinks Updated on{" "}
                <code className="font-mono text-xs">{saveResult.branch}</code>
              </p>
              <p className="mt-1 text-xs text-emerald-900">{saveResult.message}</p>
              <div className="mt-2.5 flex flex-wrap gap-3 text-xs font-bold">
                {saveResult.commitUrl ? (
                  <a
                    href={saveResult.commitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                  >
                    <span>View Commit</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {saveResult.fileUrl ? (
                  <a
                    href={saveResult.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-800 underline underline-offset-2 hover:text-emerald-950"
                  >
                    <span>View JSON File</span>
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
          className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>Loading footer backlinks from GitHub…</span>
        </div>
      ) : items.length === 0 ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">No backlinks configured yet.</p>
          <p className="mt-1 text-xs text-slate-500">
            Click &ldquo;Add Backlink&rdquo; above to add a partner link to the footer.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="grid gap-3 md:grid-cols-12 md:items-end">
                <div className="md:col-span-5">
                  <label
                    htmlFor={`backlink-label-${index}`}
                    className="block text-xs font-bold text-slate-700"
                  >
                    Link Label #{index + 1} <span className="text-red-600">*</span>
                  </label>
                  <input
                    id={`backlink-label-${index}`}
                    type="text"
                    required
                    maxLength={MAX_BACKLINK_LABEL_LENGTH}
                    value={item.label}
                    onChange={(e) => handleUpdate(index, "label", e.target.value)}
                    placeholder="AC Repair in Kakinada"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div className="md:col-span-5">
                  <label
                    htmlFor={`backlink-href-${index}`}
                    className="block text-xs font-bold text-slate-700"
                  >
                    Target URL <span className="text-red-600">*</span>
                  </label>
                  <input
                    id={`backlink-href-${index}`}
                    type="url"
                    required
                    maxLength={MAX_BACKLINK_URL_LENGTH}
                    value={item.href}
                    onChange={(e) => handleUpdate(index, "href", e.target.value)}
                    placeholder="https://acrepairinkakinada.taruninti.in/"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-[#0F172A] shadow-xs outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
                  />
                </div>

                <div className="flex items-center justify-end gap-1.5 md:col-span-2">
                  <button
                    type="button"
                    onClick={() => handleMove(index, -1)}
                    disabled={index === 0 || saving}
                    aria-label={`Move backlink ${index + 1} up`}
                    title="Move up"
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(index, 1)}
                    disabled={index === items.length - 1 || saving}
                    aria-label={`Move backlink ${index + 1} down`}
                    title="Move down"
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    disabled={saving}
                    aria-label={`Remove backlink ${index + 1}`}
                    title="Remove backlink"
                    className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition hover:bg-red-100 disabled:opacity-40"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <p className="text-xs text-slate-500">
          {items.length}/{MAX_BACKLINKS} backlinks • Push to{" "}
          <code className="font-mono">{branch}</code> triggers an automatic Vercel rebuild.
        </p>
        <button
          type="submit"
          disabled={loading || saving || !hasUnsavedChanges}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Saving to GitHub…</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>Save Backlinks</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
