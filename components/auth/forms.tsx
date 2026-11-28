"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Field, PasswordField } from "./field";
import { FormMessage, type Feedback } from "./form-message";
import { authLink } from "./auth-shell";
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
import { forgotPasswordAction, resetPasswordAction, signInAction, signUpAction, type ActionResult } from "@/app/(auth)/actions";

/** Runs a server action, shows its result, and navigates on success. */
function useAuthSubmit() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [feedback, setFeedback] = useState<Feedback>(null);

  const run = (action: () => Promise<ActionResult>, onSuccess?: () => void) => {
    setFeedback(null);
    start(async () => {
      const res = await action();
      if (!res.ok) return setFeedback({ type: "error", text: res.error });
      if (res.message) setFeedback({ type: "success", text: res.message });
      onSuccess?.();
      if (res.redirectTo) {
        router.push(res.redirectTo);
        router.refresh();
      }
    });
  };
  return { pending, feedback, run };
}

export function SignInForm({ next, notice }: { next?: string; notice?: string }) {
  const { pending, feedback, run } = useAuthSubmit();
  const { register, handleSubmit, formState: { errors } } = useForm<SignInValues>({ resolver: zodResolver(signInSchema) });
  return (
    <form noValidate onSubmit={handleSubmit((v) => run(() => signInAction(v, next)))} className="space-y-5">
      {notice && <FormMessage feedback={{ type: "error", text: notice }} />}
      <Field label="Email" type="email" autoComplete="email" inputMode="email" error={errors.email?.message} {...register("email")} />
      <div>
        <PasswordField label="Password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
        <p className="mt-2 text-right text-sm">
          <Link href="/forgot-password" className={authLink}>Forgot password?</Link>
        </p>
      </div>
      <FormMessage feedback={feedback} />
      <Button type="submit" size="lg" className="w-full" loading={pending}>Sign in</Button>
    </form>
  );
}

export function SignUpForm() {
  const { pending, feedback, run } = useAuthSubmit();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<SignUpValues>({ resolver: zodResolver(signUpSchema) });
  return (
    <form noValidate onSubmit={handleSubmit((v) => run(() => signUpAction(v), () => reset()))} className="space-y-5">
      <Field label="Full name (optional)" autoComplete="name" error={errors.fullName?.message} {...register("fullName")} />
      <Field label="Email" type="email" autoComplete="email" inputMode="email" error={errors.email?.message} {...register("email")} />
      <PasswordField label="Password" autoComplete="new-password" hint="At least 8 characters, with a letter and a number." error={errors.password?.message} {...register("password")} />
      <PasswordField label="Confirm password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
      <FormMessage feedback={feedback} />
      <Button type="submit" size="lg" className="w-full" loading={pending}>Create account</Button>
    </form>
  );
}

export function ForgotPasswordForm() {
  const { pending, feedback, run } = useAuthSubmit();
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema) });
  return (
    <form noValidate onSubmit={handleSubmit((v) => run(() => forgotPasswordAction(v)))} className="space-y-5">
      <Field label="Email" type="email" autoComplete="email" inputMode="email" error={errors.email?.message} {...register("email")} />
      <FormMessage feedback={feedback} />
      <Button type="submit" size="lg" className="w-full" loading={pending}>Send reset link</Button>
    </form>
  );
}

export function ResetPasswordForm() {
  const { pending, feedback, run } = useAuthSubmit();
  const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordValues>({ resolver: zodResolver(resetPasswordSchema) });
  return (
    <form noValidate onSubmit={handleSubmit((v) => run(() => resetPasswordAction(v)))} className="space-y-5">
      <PasswordField label="New password" autoComplete="new-password" hint="At least 8 characters, with a letter and a number." error={errors.password?.message} {...register("password")} />
      <PasswordField label="Confirm new password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
      <FormMessage feedback={feedback} />
      <Button type="submit" size="lg" className="w-full" loading={pending}>Update password</Button>
    </form>
  );
}
