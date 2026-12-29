import { NextResponse, type NextRequest } from "next/server";
import { hasSupabase, safePath } from "@/lib/config";
import { authClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if (hasSupabase && code) {
    const { error } = await (await authClient()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safePath(request.nextUrl.searchParams.get("next")), request.url));
  }
  return NextResponse.redirect(new URL("/pack1/login?error=1", request.url));
}
