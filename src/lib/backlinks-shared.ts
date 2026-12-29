export const BACKLINKS_FILE_PATH = "src/data/backlinks.json";
export const MAX_BACKLINKS = 25;
export const MAX_BACKLINK_LABEL_LENGTH = 100;
export const MAX_BACKLINK_URL_LENGTH = 500;

export interface BacklinkItem {
  label: string;
  href: string;
}

export function isValidBacklinkUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_BACKLINK_URL_LENGTH) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateBacklinksList(
  raw: unknown
): { ok: true; data: BacklinkItem[] } | { ok: false; error: string } {
  if (!Array.isArray(raw)) {
    return { ok: false, error: "Backlinks must be a list of items." };
  }

  if (raw.length > MAX_BACKLINKS) {
    return {
      ok: false,
      error: `You can configure up to ${MAX_BACKLINKS} backlinks.`,
    };
  }

  const normalized: BacklinkItem[] = [];
  const seenUrls = new Set<string>();

  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== "object") {
      return {
        ok: false,
        error: `Backlink #${i + 1} must be an object with label and href.`,
      };
    }

    const record = item as Record<string, unknown>;
    const label =
      typeof record.label === "string"
        ? record.label.replace(/\s+/g, " ").trim()
        : "";
    const href = typeof record.href === "string" ? record.href.trim() : "";

    if (!label) {
      return {
        ok: false,
        error: `Backlink #${i + 1} is missing a label.`,
      };
    }
    if (label.length > MAX_BACKLINK_LABEL_LENGTH) {
      return {
        ok: false,
        error: `Backlink #${i + 1} label must be ${MAX_BACKLINK_LABEL_LENGTH} characters or fewer.`,
      };
    }
    if (!isValidBacklinkUrl(href)) {
      return {
        ok: false,
        error: `Backlink #${i + 1} URL must be a valid http:// or https:// address.`,
      };
    }

    const canonicalKey = href.replace(/\/+$/, "").toLowerCase();
    if (seenUrls.has(canonicalKey)) {
      return {
        ok: false,
        error: `Duplicate backlink URL detected: ${href}`,
      };
    }
    seenUrls.add(canonicalKey);

    normalized.push({ label, href });
  }

  return { ok: true, data: normalized };
}
