"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth";
import { getSiteUrl } from "@/lib/env";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
  type ForgotPasswordValues,
  type ResetPasswordValues,
  type SignInValues,
  type SignUpValues,
} from "@/lib/validation/auth";

export type ActionResult = { ok: true; message?: string; redirectTo?: string } | { ok: false; error: string };

const NOT_CONFIGURED = "Sign-in is not available right now. Please try again later.";
const GENERIC = "Something went wrong. Please try again.";

async function getOrigin() {
  const configured = getSiteUrl();
  if (configured) return configured.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}

// Every action re-validates on the server. Client-side validation is a convenience only.

export async function signInAction(values: SignInValues, next?: string): Promise<ActionResult> {
  const parsed = signInSchema.safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: NOT_CONFIGURED };

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    // Same message for unknown email and wrong password, so accounts cannot be probed.
    const unconfirmed = error.code === "email_not_confirmed";
    return {
      ok: false,
      error: unconfirmed ? "Please confirm your email first. Check your inbox for the link." : "Incorrect email or password.",
    };
  }
  return { ok: true, redirectTo: safeNext(next) };
}

export async function signUpAction(values: SignUpValues): Promise<ActionResult> {
  const parsed = signUpSchema.safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: NOT_CONFIGURED };

  const { email, password, fullName } = parsed.data;
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${await getOrigin()}/auth/callback`,
      data: fullName ? { full_name: fullName } : undefined,
    },
  });
  if (error) return { ok: false, error: error.code === "weak_password" ? "Choose a stronger password." : GENERIC };

  // A session exists only when email confirmation is turned off in Supabase.
  if (data.session) return { ok: true, redirectTo: "/dashboard" };
  return { ok: true, message: "Check your email for a confirmation link to finish creating your account." };
}

export async function forgotPasswordAction(values: ForgotPasswordValues): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: NOT_CONFIGURED };

  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${await getOrigin()}/auth/callback?next=/reset-password`,
  });
  // Always the same answer, whether or not the account exists.
  return { ok: true, message: "If an account exists for that email, a reset link is on its way." };
}

export async function resetPasswordAction(values: ResetPasswordValues): Promise<ActionResult> {
  const parsed = resetPasswordSchema.safeParse(values);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? GENERIC };

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: NOT_CONFIGURED };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "This reset link has expired. Request a new one." };

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { ok: false, error: error.code === "same_password" ? "Choose a different password." : GENERIC };
  return { ok: true, redirectTo: "/dashboard" };
}

export async function signOutAction() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}
