import { NextResponse } from "next/server";
import { describeEnv, isSupabaseConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

/** Setup check: shows which settings exist (true/false only, never the values). */
export async function GET() {
  return NextResponse.json({ supabaseConfigured: isSupabaseConfigured(), settingsPresent: describeEnv() }, { headers: { "Cache-Control": "no-store" } });
}
