import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { demoLogin, hasSupabase } from "./config";
import { db } from "./db";
import { authClient } from "./supabase";
import type { User } from "./types";

export const currentUser = cache(async (): Promise<User | null> => {
  // Luôn đọc cookie trước để mọi trang phụ thuộc đăng nhập được render theo từng request.
  const jar = await cookies();
  if (hasSupabase) {
    const { data } = await (await authClient()).auth.getUser();
    const u = data.user;
    if (!u?.email) return null;
    return (await db.user(u.id)) ??
      db.ensureUser(u.id, u.email, u.user_metadata?.full_name ?? u.email.split("@")[0]);
  }
  if (!demoLogin) return null;
  const id = jar.get("demo_user")?.value;
  return id ? db.user(id) : null;
});

export async function requireUser(next: string): Promise<User> {
  return (await currentUser()) ?? redirect(`/pack1/login?next=${encodeURIComponent(next)}`);
}

export async function requireAdmin(): Promise<User> {
  const user = await requireUser("/pack1/admin");
  if (user.role !== "ADMIN") redirect("/pack1");
  return user;
}
