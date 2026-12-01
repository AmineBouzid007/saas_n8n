import type { Metadata } from "next";
import { Activity } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";
import { EmptyState } from "@/components/app/empty-state";
import { getUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { RunList, type RunRow } from "@/components/app/run-list";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await getUser();
  const name = typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name.split(" ")[0] : null;

  // Row Level Security already limits this to the signed-in user's own runs.
  const supabase = await createClient();
  const { data, error } = supabase
    ? await supabase.from("runs").select("id, created_at, status, product_name, language").order("created_at", { ascending: false }).limit(10)
    : { data: null, error: null };
  if (error) console.error("dashboard runs query failed", { code: error.code, message: error.message });
  const runs = (data ?? []) as RunRow[];

  return (
    <div className="space-y-10">
      <Reveal>
        <p className="text-sm font-medium text-muted-foreground">Dashboard</p>
        <h1 className="mt-1 text-4xl sm:text-5xl">{name ? `Welcome, ${name}.` : "Welcome."}</h1>
        <p className="mt-3 max-w-xl text-lg text-muted-foreground">Start with a product. Startilo will help you understand it before you decide how to advertise it.</p>
        <div className="mt-6">
          <LinkButton href="/dashboard/new" size="lg" arrow>New product analysis</LinkButton>
        </div>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Reveal delay={0.05}>
          <Card className="h-full">
            <h2 className="text-2xl">Recent analyses</h2>
            <p className="mt-1 text-sm text-muted-foreground">Your latest product analyses, newest first.</p>
            <RunList runs={runs} failed={error ? { code: error.code, message: error.message } : undefined} />
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="h-full">
            <h2 className="text-2xl">Recent activity</h2>
            <p className="mt-1 text-sm text-muted-foreground">Updates on your analyses.</p>
            <EmptyState icon={<Activity className="size-5" />} title="Nothing yet" className="mt-6">
              Activity will show here after your first analysis.
            </EmptyState>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
