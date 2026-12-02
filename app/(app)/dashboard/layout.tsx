import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MobileNav, Sidebar } from "@/components/app/nav";
import { Wordmark } from "@/components/app/wordmark";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // proxy.ts already redirects, but authorization is also checked here on the server.
  const user = await getUser();
  if (!user) redirect("/sign-in");

  return (
    <div data-theme="dark" className="relative flex min-h-dvh overflow-x-clip bg-background text-foreground">
      {/* Warm ambient light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_40%_at_75%_0%,rgb(255_83_34/0.14),transparent_70%),radial-gradient(40%_30%_at_10%_100%,rgb(255_83_34/0.06),transparent_70%)]"
      />
      <Sidebar email={user.email ?? ""} />
      <div className="relative min-w-0 flex-1">
        <MobileNav />
        <main id="main" className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8 lg:py-12">
          {children}
        </main>
        <div className="pb-20 lg:pb-0">
          <Wordmark />
        </div>
      </div>
    </div>
  );
}
