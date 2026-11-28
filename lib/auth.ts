import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

/** Current authenticated user, validated with Supabase. Null when signed out or not configured. */
export const getUser = cache(async () => {
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

/** Only allow same-site relative redirects. Blocks open-redirect attempts like //evil.com. */
export function safeNext(value: string | null | undefined, fallback = "/dashboard") {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}
