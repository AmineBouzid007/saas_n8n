import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { signOutAction } from "@/app/(auth)/actions";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Settings" };

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-border py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="break-all font-medium">{value}</dd>
    </div>
  );
}

export default async function SettingsPage() {
  const user = await getUser();
  const name = typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name : "Not set";
  const since = user?.created_at ? new Date(user.created_at).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" }) : "";

  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium text-muted-foreground">Settings</p>
      <h1 className="mt-1 text-4xl sm:text-5xl">Account</h1>

      <Card className="mt-8">
        <dl>
          <Row label="Name" value={name} />
          <Row label="Email" value={user?.email ?? ""} />
          {since && <Row label="Member since" value={since} />}
        </dl>
      </Card>

      <Card className="mt-6">
        <h2 className="text-xl">Password</h2>
        <p className="mt-1 text-sm text-muted-foreground">To change your password, request a reset link by email.</p>
        <p className="mt-4"><Link href="/forgot-password" className="font-medium underline decoration-accent decoration-2 underline-offset-4">Send a reset link</Link></p>
      </Card>

      <form action={signOutAction} className="mt-6">
        <Button type="submit" variant="secondary">Sign out</Button>
      </form>
    </div>
  );
}
