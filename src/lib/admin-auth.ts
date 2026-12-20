import crypto from "node:crypto";

export interface AdminAuthResult {
  ok: boolean;
  status?: 401 | 503;
  error?: string;
}

function sha256(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function verifyAdminRequest(request: Request): AdminAuthResult {
  const configuredSecret = process.env.BLOG_ADMIN_SECRET?.trim();
  if (!configuredSecret) {
    return {
      ok: false,
      status: 503,
      error:
        "Admin publishing is disabled until BLOG_ADMIN_SECRET is set in Vercel Environment Variables.",
    };
  }

  const authHeader = request.headers.get("authorization");
  const customHeader = request.headers.get("x-admin-secret");

  let provided = "";
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    provided = authHeader.slice(7).trim();
  } else if (customHeader) {
    provided = customHeader.trim();
  }

  if (!provided) {
    return {
      ok: false,
      status: 401,
      error: "Admin passphrase is required.",
    };
  }

  const expectedDigest = sha256(configuredSecret);
  const providedDigest = sha256(provided);

  if (!crypto.timingSafeEqual(expectedDigest, providedDigest)) {
    return {
      ok: false,
      status: 401,
      error: "Invalid admin passphrase.",
    };
  }

  return { ok: true };
}
