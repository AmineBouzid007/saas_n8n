/**
 * Public Supabase settings, read when the request happens (not frozen at build time).
 *
 * Reading process.env[key] with a variable key stops Next.js from copying the value into the
 * build. That way, adding or changing the variables on Vercel works without depending on when
 * the last build ran. Only server code uses these values.
 */
function read(key: string): string | undefined {
  const value = process.env[key]?.trim();
  return value ? value : undefined;
}

export function getSupabaseEnv(): { url: string; anonKey: string } | null {
  const url = read("NEXT_PUBLIC_SUPABASE_URL");
  const anonKey = read("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export const getSiteUrl = () => read("NEXT_PUBLIC_SITE_URL");

export const isSupabaseConfigured = () => getSupabaseEnv() !== null;

/** Which settings are present. Never returns the values themselves. */
export function describeEnv() {
  return {
    NEXT_PUBLIC_SUPABASE_URL: read("NEXT_PUBLIC_SUPABASE_URL") !== undefined,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: read("NEXT_PUBLIC_SUPABASE_ANON_KEY") !== undefined,
    NEXT_PUBLIC_SITE_URL: read("NEXT_PUBLIC_SITE_URL") !== undefined,
  };
}

/** Server-only. Production URL of the n8n "On form submission" trigger. */
export const getN8nFormUrl = () => read("N8N_FORM_URL");
