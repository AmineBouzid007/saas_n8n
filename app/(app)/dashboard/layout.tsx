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
      {/* Soft neutral light: sandstone from the top right, steel from the bottom left */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_42%_at_78%_0%,rgb(232_228_221/0.09),transparent_70%),radial-gradient(45%_35%_at_8%_100%,rgb(60_59_58/0.55),transparent_70%)]"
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
