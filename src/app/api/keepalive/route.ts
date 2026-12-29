import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Vercel Cron gọi mỗi ngày để Supabase Free không bị tạm dừng. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`)
    return new Response("Unauthorized", { status: 401 });
  await db.list({ status: "APPROVED", pageSize: 1 });
  return Response.json({ ok: true });
}
