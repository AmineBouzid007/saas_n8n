import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

// Only run where a session matters. Public marketing pages stay fully static.
export const config = {
  matcher: ["/dashboard/:path*", "/sign-in", "/sign-up", "/forgot-password", "/reset-password"],
};
