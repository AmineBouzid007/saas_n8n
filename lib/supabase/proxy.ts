import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "@/lib/env";

const AUTH_PAGES = ["/sign-in", "/sign-up", "/forgot-password"];

function isProtected(path: string) {
  return path === "/dashboard" || path.startsWith("/dashboard/");
}

/** Refreshes the Supabase session cookie and guards private routes. Called from proxy.ts. */
export async function updateSession(request: NextRequest) {
  const env = getSupabaseEnv();
  const path = request.nextUrl.pathname;

  const toSignIn = () => {
    const url = request.nextUrl.clone();
    url.pathname = "/sign-in";
    url.search = "";
    if (isProtected(path)) url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  };

  if (!env) return isProtected(path) ? toSignIn() : NextResponse.next({ request });

  let response = NextResponse.next({ request });

  const supabase = createServerClient(env.url, env.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getUser() validates the token with Supabase, unlike reading the cookie alone.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const redirectWithCookies = (target: NextResponse) => {
    response.cookies.getAll().forEach((c) => target.cookies.set(c));
    return target;
  };

  if (!user && isProtected(path)) return redirectWithCookies(toSignIn());

  if (user && AUTH_PAGES.includes(path)) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    return redirectWithCookies(NextResponse.redirect(url));
  }

  return response;
}
