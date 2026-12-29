"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { currentUser, requireAdmin, requireUser } from "@/lib/auth";
import { demoLogin, hasSupabase, safePath, siteUrl } from "@/lib/config";
import { db } from "@/lib/db";
import { sendApproved } from "@/lib/email";
import { deleteImages, saveImage } from "@/lib/images";
import { authClient } from "@/lib/supabase";
import { projectSchema, slugify } from "@/lib/validate";

export type FormState = { error?: string; message?: string };

const HOURLY_LIMIT = 10;
const str = (form: FormData, key: string) => String(form.get(key) ?? "");

export async function saveProject(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser("/pack1/submit");
  if (user.isBlocked) return { error: "Tài khoản của bạn đang bị khoá." };

  const id = str(form, "id");
  const existing = id ? await db.byId(id) : null;
  if (id && (!existing || (existing.author_id !== user.id && user.role !== "ADMIN")))
    return { error: "Không tìm thấy bài hoặc bạn không có quyền sửa." };

  const parsed = projectSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const file = form.get("image");
  const hasFile = file instanceof File && file.size > 0;
  if (!existing && !hasFile) return { error: "Vui lòng tải lên hình ảnh." };

  if (!existing && (await db.countSince(user.id, new Date(Date.now() - 3_600_000).toISOString())) >= HOURLY_LIMIT)
    return { error: `Bạn đã gửi ${HOURLY_LIMIT} bài trong 1 giờ, vui lòng thử lại sau.` };

  let images: { image_url: string; thumb_url: string } | undefined;
  if (hasFile) {
    try {
      images = await saveImage(file);
    } catch (e) {
      return { error: (e as Error).message };
    }
  }

  const now = new Date().toISOString();
  if (existing) {
    // Chủ bài sửa thì duyệt lại; admin sửa thì giữ nguyên trạng thái.
    const reset = user.role === "ADMIN"
      ? {}
      : { moderation_status: "PENDING" as const, approved_at: null, rejection_reason: null };
    await db.update(existing.id, { ...parsed.data, ...images, ...reset, updated_at: now });
    if (images) await deleteImages(existing.image_url, existing.thumb_url);
  } else {
    await db.insert({
      ...parsed.data, ...images!, id: crypto.randomUUID(), slug: slugify(parsed.data.title), author_id: user.id,
      moderation_status: "PENDING", rejection_reason: null, approved_at: null, created_at: now, updated_at: now,
    });
  }
  revalidatePath("/", "layout");
  redirect(existing && existing.author_id !== user.id ? "/pack1/admin" : "/pack1/my-projects?saved=1");
}

export async function moderate(form: FormData) {
  await requireAdmin();
  const project = await db.byId(str(form, "id"));
  if (!project) return;
  const action = str(form, "action");
  const now = new Date().toISOString();
  if (action === "approve" && project.moderation_status !== "APPROVED") {
    await db.update(project.id, { moderation_status: "APPROVED", approved_at: now, rejection_reason: null, updated_at: now });
    const author = await db.user(project.author_id);
    if (author) await db.logEmail(project.id, author.email, await sendApproved(author.email, project));
  } else if (action === "reject") {
    const reason = str(form, "reason").trim().slice(0, 500) || null;
    await db.update(project.id, { moderation_status: "REJECTED", approved_at: null, rejection_reason: reason, updated_at: now });
  } else if (action === "delete") {
    await db.remove(project.id);
    await deleteImages(project.image_url, project.thumb_url);
  }
  revalidatePath("/", "layout");
}

export async function toggleBlock(form: FormData) {
  const admin = await requireAdmin();
  const id = str(form, "id");
  if (id !== admin.id) await db.setBlocked(id, str(form, "blocked") === "1");
  revalidatePath("/pack1/admin/users");
}

async function origin() {
  const h = await headers();
  return h.get("origin") ?? siteUrl;
}

export async function signInGoogle(form: FormData) {
  if (!hasSupabase) return;
  const next = safePath(form.get("next"));
  const { data, error } = await (await authClient()).auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${await origin()}/auth/callback?next=${encodeURIComponent(next)}` },
  });
  redirect(error || !data.url ? "/pack1/login?error=1" : data.url);
}

export async function signInEmail(_: FormState, form: FormData): Promise<FormState> {
  if (!hasSupabase) return { error: "Chưa cấu hình đăng nhập." };
  const next = safePath(form.get("next"));
  const { error } = await (await authClient()).auth.signInWithOtp({
    email: str(form, "email"),
    options: { emailRedirectTo: `${await origin()}/auth/callback?next=${encodeURIComponent(next)}` },
  });
  return error
    ? { error: "Không gửi được email, vui lòng thử lại sau." }
    : { message: "Đã gửi link đăng nhập. Hãy mở email trên chính trình duyệt này." };
}

export async function signInDemo(form: FormData) {
  if (!demoLogin) return;
  const id = str(form, "role") === "admin" ? "demo-admin" : "demo-fan";
  (await cookies()).set("demo_user", id, { httpOnly: true, sameSite: "lax", path: "/" });
  redirect(safePath(form.get("next")));
}

export async function signOut() {
  if (hasSupabase && (await currentUser())) await (await authClient()).auth.signOut();
  (await cookies()).delete("demo_user");
  redirect("/pack1");
}
