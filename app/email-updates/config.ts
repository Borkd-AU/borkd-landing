export interface PublicSupabaseConfig {
  url: string;
  publicKey: string;
}

const BASE64URL_RE = /^[A-Za-z0-9_-]+$/;

function normalizeHttpsOrigin(raw: string | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed.startsWith("https://")) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return "";
    if (parsed.origin !== trimmed) return "";
    return parsed.origin;
  } catch {
    return "";
  }
}

export function isPublicSupabaseKey(raw: string | undefined): boolean {
  if (!raw) return false;
  const key = raw.trim();
  if (!key || /\s/.test(key)) return false;
  if (key.startsWith("sb_secret_")) return false;
  if (key.startsWith("sb_publishable_")) {
    return key.length > "sb_publishable_".length;
  }

  // Allow Supabase anon JWTs while strictly rejecting service_role or other JWTs.
  const parts = key.split(".");
  if (parts.length !== 3 || parts.some((part) => !BASE64URL_RE.test(part))) {
    return false;
  }
  try {
    const json = Buffer.from(parts[1], "base64url").toString("utf8");
    const payload = JSON.parse(json) as { role?: unknown };
    return payload?.role === "anon";
  } catch {
    return false;
  }
}

/**
 * Reuses the site's existing public app-Supabase environment variables
 * (`DELETE_SUPABASE_URL` and `DELETE_PUBLIC_KEY`). Never falls back to
 * waitlist `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY`.
 */
export function resolvePublicSupabaseConfig(
  env: Record<string, string | undefined>,
): PublicSupabaseConfig {
  const url = normalizeHttpsOrigin(env.DELETE_SUPABASE_URL);
  const key = env.DELETE_PUBLIC_KEY?.trim() ?? "";
  const publicKey = isPublicSupabaseKey(key) ? key : "";
  if (!url || !publicKey) return { url: "", publicKey: "" };
  return { url, publicKey };
}
