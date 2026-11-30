export const CACHE_MAX_AGE_MS = 7 * 86_400_000;

export async function contextFingerprint(context: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(context));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Reusa sugerencias guardadas solo si la información del contacto no cambió y tienen menos de 7 días. */
export function isCacheReusable(
  row: { fingerprint: string; updated_at: string; suggestions: unknown } | null,
  fingerprint: string,
  now = Date.now(),
): boolean {
  if (!row || row.fingerprint !== fingerprint) return false;
  if (!Array.isArray(row.suggestions) || row.suggestions.length === 0) return false;
  return now - new Date(row.updated_at).getTime() < CACHE_MAX_AGE_MS;
}
