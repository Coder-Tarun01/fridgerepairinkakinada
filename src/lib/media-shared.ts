export const MEDIA_DIR = "public/media/blog";
export const MEDIA_PUBLIC_PREFIX = "/media/blog";
export const MAX_MEDIA_BYTES = 4 * 1024 * 1024; // 4 MB (fits safely inside Vercel 4.5 MB body limit)

export const ALLOWED_IMAGE_EXTENSIONS = [
  "jpg",
  "jpeg",
  "png",
  "webp",
  "gif",
  "avif",
] as const;

export const ALLOWED_VIDEO_EXTENSIONS = ["mp4", "webm", "mov"] as const;

export const ALLOWED_MEDIA_EXTENSIONS = [
  ...ALLOWED_IMAGE_EXTENSIONS,
  ...ALLOWED_VIDEO_EXTENSIONS,
] as const;

export const MEDIA_ACCEPT_ATTR =
  "image/jpeg,image/png,image/webp,image/gif,image/avif,video/mp4,video/webm,video/quicktime";

export type MediaKind = "image" | "video";

export function getMediaKindFromFilename(filename: string): MediaKind | null {
  const ext = getFileExtension(filename);
  if ((ALLOWED_IMAGE_EXTENSIONS as readonly string[]).includes(ext)) {
    return "image";
  }
  if ((ALLOWED_VIDEO_EXTENSIONS as readonly string[]).includes(ext)) {
    return "video";
  }
  return null;
}

export function getFileExtension(filename: string): string {
  const clean = filename.split("?")[0]?.split("#")[0] ?? "";
  const lastDot = clean.lastIndexOf(".");
  if (lastDot < 0) return "";
  return clean.slice(lastDot + 1).toLowerCase();
}

export function isVideoMediaUrl(src: string): boolean {
  return getMediaKindFromFilename(src) === "video";
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function sanitizeMediaBaseName(filename: string): string {
  const lastDot = filename.lastIndexOf(".");
  const rawBase = lastDot > 0 ? filename.slice(0, lastDot) : filename;
  const cleaned = rawBase
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return cleaned || "media";
}

export function buildAltTextFromFilename(filename: string): string {
  const base = sanitizeMediaBaseName(filename).replace(/^\d{10,}-/, "");
  const words = base.split("-").filter(Boolean);
  if (words.length === 0) return "Blog media";
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
