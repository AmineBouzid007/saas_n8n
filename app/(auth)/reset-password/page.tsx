import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell, authLink } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/forms";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function ResetPasswordPage() {
  // The recovery link signs the user in temporarily. Without that session there is nothing to reset.
  const user = await getUser();
  if (!user) {
    return (
      <AuthShell title="This link has expired" subtitle="Reset links work once and for a short time." footer={<Link href="/sign-in" className={authLink}>Back to sign in</Link>}>
        <Link href="/forgot-password" className={authLink}>Request a new reset link</Link>
      </AuthShell>
    );
  }
  return (
    <AuthShell title="Choose a new password" subtitle="Pick something you have not used before.">
      <ResetPasswordForm />
    </AuthShell>
  );
}
