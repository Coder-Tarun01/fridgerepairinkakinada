import { handleApiError, jsonResponse, requireAdmin } from "@/lib/blog-api";
import {
  getGitHubConfig,
  listRepoFilesInDir,
  upsertRepoBinaryFile,
} from "@/lib/github";
import {
  MAX_MEDIA_BYTES,
  MEDIA_DIR,
  MEDIA_PUBLIC_PREFIX,
  buildAltTextFromFilename,
  getFileExtension,
  getMediaKindFromFilename,
  sanitizeMediaBaseName,
  type MediaKind,
} from "@/lib/media-shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_MIME_BY_EXT: Record<string, readonly string[]> = {
  jpg: ["image/jpeg"],
  jpeg: ["image/jpeg"],
  png: ["image/png"],
  webp: ["image/webp"],
  gif: ["image/gif"],
  avif: ["image/avif"],
  mp4: ["video/mp4"],
  webm: ["video/webm"],
  mov: ["video/quicktime", "video/mp4"],
};

function matchesMagicBytes(ext: string, bytes: Buffer): boolean {
  if (bytes.length < 12) return false;

  switch (ext) {
    case "jpg":
    case "jpeg":
      return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case "png":
      return (
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
      );
    case "gif": {
      const header = bytes.subarray(0, 6).toString("ascii");
      return header === "GIF87a" || header === "GIF89a";
    }
    case "webp":
      return (
        bytes.subarray(0, 4).toString("ascii") === "RIFF" &&
        bytes.subarray(8, 12).toString("ascii") === "WEBP"
      );
    case "webm":
      return (
        bytes[0] === 0x1a &&
        bytes[1] === 0x45 &&
        bytes[2] === 0xdf &&
        bytes[3] === 0xa3
      );
    case "mp4":
    case "mov":
    case "avif":
      // ISO Base Media File Format container (ftyp box at bytes 4..8)
      return bytes.subarray(4, 8).toString("ascii") === "ftyp";
    default:
      return false;
  }
}

export async function GET(request: Request) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const config = getGitHubConfig();
    const files = await listRepoFilesInDir(config, MEDIA_DIR);

    const media = files
      .map((entry) => {
        const kind = getMediaKindFromFilename(entry.name);
        if (!kind) return null;
        const publicUrl = `${MEDIA_PUBLIC_PREFIX}/${entry.name}`;
        const alt = buildAltTextFromFilename(entry.name);
        return {
          name: entry.name,
          path: entry.path,
          publicUrl,
          kind,
          size: entry.size ?? 0,
          sha: entry.sha,
          fileUrl: entry.html_url ?? null,
          markdownSnippet: `![${alt}](${publicUrl})`,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => b.name.localeCompare(a.name));

    return jsonResponse({
      media,
      mediaDir: MEDIA_DIR,
      branch: config.branch,
      maxBytes: MAX_MEDIA_BYTES,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse(
      { error: "Expected multipart/form-data containing a file." },
      400
    );
  }

  const fileEntry = formData.get("file");
  if (!(fileEntry instanceof File)) {
    return jsonResponse({ error: "No media file was provided." }, 400);
  }

  if (fileEntry.size === 0) {
    return jsonResponse({ error: "The selected file is empty." }, 400);
  }

  if (fileEntry.size > MAX_MEDIA_BYTES) {
    return jsonResponse(
      {
        error:
          "File exceeds the 4 MB upload limit for direct GitHub/Vercel uploads. Please compress the file or embed a YouTube/external URL for larger videos.",
      },
      413
    );
  }

  const ext = getFileExtension(fileEntry.name);
  const kind: MediaKind | null = getMediaKindFromFilename(fileEntry.name);
  const allowedMimes = ALLOWED_MIME_BY_EXT[ext];

  if (!kind || !allowedMimes) {
    return jsonResponse(
      {
        error:
          "Unsupported file format. Allowed images: JPG, PNG, WebP, GIF, AVIF. Allowed videos: MP4, WebM, MOV.",
      },
      400
    );
  }

  const mimeType = fileEntry.type.toLowerCase();
  if (mimeType && !allowedMimes.includes(mimeType)) {
    return jsonResponse(
      {
        error: `MIME type "${mimeType}" does not match the .${ext} extension.`,
      },
      400
    );
  }

  const bytes = Buffer.from(await fileEntry.arrayBuffer());
  if (!matchesMagicBytes(ext, bytes)) {
    return jsonResponse(
      {
        error:
          "File contents do not match the declared image or video format.",
      },
      400
    );
  }

  const rawAlt = formData.get("alt");
  const customAlt =
    typeof rawAlt === "string" ? rawAlt.replace(/[\r\n\[\]]+/g, " ").trim() : "";

  const baseName = sanitizeMediaBaseName(fileEntry.name);
  const stamp = Date.now();
  const safeFilename = `${stamp}-${baseName}.${ext}`;
  const repoPath = `${MEDIA_DIR}/${safeFilename}`;
  const publicUrl = `${MEDIA_PUBLIC_PREFIX}/${safeFilename}`;
  const alt = customAlt || buildAltTextFromFilename(fileEntry.name);
  const markdownSnippet = `![${alt}](${publicUrl})`;

  try {
    const config = getGitHubConfig();
    const result = await upsertRepoBinaryFile(config, {
      path: repoPath,
      bytes,
      message: `blog(media): upload ${kind} "${safeFilename}"`,
    });

    return jsonResponse(
      {
        status: "ok",
        name: safeFilename,
        path: result.path,
        publicUrl,
        kind,
        mimeType: mimeType || allowedMimes[0],
        size: fileEntry.size,
        sha: result.sha,
        branch: config.branch,
        fileUrl: result.fileUrl,
        commitUrl: result.commitUrl,
        markdownSnippet,
        message: `${kind === "video" ? "Video" : "Image"} uploaded to GitHub. Vercel will deploy it at ${publicUrl} after rebuild.`,
      },
      201
    );
  } catch (error) {
    return handleApiError(error);
  }
}
