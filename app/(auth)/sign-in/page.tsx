import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell, authLink } from "@/components/auth/auth-shell";
import { SignInForm } from "@/components/auth/forms";
import { safeNext } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue your analyses."
      footer={<>New to Startilo? <Link href="/sign-up" className={authLink}>Create an account</Link></>}
    >
      <SignInForm next={next ? safeNext(next) : undefined} notice={error === "link" ? "That link is invalid or has expired. Please try again." : undefined} />
    </AuthShell>
  );
}
