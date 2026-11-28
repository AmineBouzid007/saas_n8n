import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MobileNav, Sidebar } from "@/components/app/nav";
import { getUser } from "@/lib/auth";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // proxy.ts already redirects, but authorization is also checked here on the server.
  const user = await getUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="flex min-h-dvh">
      <Sidebar email={user.email ?? ""} />
      <div className="min-w-0 flex-1">
        <MobileNav />
        <main id="main" className="mx-auto w-full max-w-5xl px-4 py-8 pb-28 sm:px-8 lg:py-12 lg:pb-12">
          {children}
        </main>
      </div>
    </div>
  );
}
