import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell, authLink } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/forms";

export const metadata: Metadata = { title: "Create account" };

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start understanding your products before you advertise them."
      footer={<>Already have an account? <Link href="/sign-in" className={authLink}>Sign in</Link></>}
    >
      <SignUpForm />
    </AuthShell>
  );
}
