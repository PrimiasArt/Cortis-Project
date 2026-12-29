import { adminClient } from "../supabase";
import type { Project, User } from "../types";
import type { Repo } from "./index";

type ProfileRow = { id: string; email: string; display_name: string | null; role: User["role"]; is_blocked: boolean };
const toUser = (r: ProfileRow): User => ({
  id: r.id, email: r.email, displayName: r.display_name || r.email.split("@")[0], role: r.role, isBlocked: r.is_blocked,
});

function check<T extends { error: { message: string } | null }>(res: T): T {
  if (res.error) throw new Error(res.error.message);
  return res;
}
const isUuid = (v: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

export const supabaseRepo: Repo = {
  async list({ status, category, authorId, search, page = 1, pageSize = 20 }) {
    let q = adminClient().from("projects").select("*", { count: "exact" });
    if (status) q = q.eq("moderation_status", status);
    if (category) q = q.eq("category", category);
    if (authorId) q = q.eq("author_id", authorId);
    if (search) q = q.ilike("title", `%${search.replace(/[\\%_]/g, "\\$&")}%`);
    const from = (page - 1) * pageSize;
    const res = await q
      .order(status === "APPROVED" ? "approved_at" : "created_at", { ascending: false })
      .range(from, from + pageSize - 1);
    // PGRST103: trang vượt quá số bản ghi
    if (res.error?.code === "PGRST103") return { items: [], total: 0 };
    check(res);
    return { items: (res.data ?? []) as Project[], total: res.count ?? 0 };
  },
  async bySlug(slug) {
    const res = check(await adminClient().from("projects").select("*").eq("slug", slug).maybeSingle());
    return res.data as Project | null;
  },
  async byId(id) {
    if (!isUuid(id)) return null;
    const res = check(await adminClient().from("projects").select("*").eq("id", id).maybeSingle());
    return res.data as Project | null;
  },
  async insert(p) {
    check(await adminClient().from("projects").insert(p));
  },
  async update(id, patch) {
    check(await adminClient().from("projects").update(patch).eq("id", id));
  },
  async remove(id) {
    check(await adminClient().from("projects").delete().eq("id", id));
  },
  async countSince(authorId, iso) {
    const res = check(
      await adminClient().from("projects").select("id", { count: "exact", head: true })
        .eq("author_id", authorId).gte("created_at", iso),
    );
    return res.count ?? 0;
  },
  async user(id) {
    if (!isUuid(id)) return null;
    const res = check(await adminClient().from("profiles").select("*").eq("id", id).maybeSingle());
    return res.data ? toUser(res.data as ProfileRow) : null;
  },
  async ensureUser(id, email, displayName) {
    check(await adminClient().from("profiles")
      .upsert({ id, email, display_name: displayName }, { onConflict: "id", ignoreDuplicates: true }));
    return (await this.user(id))!;
  },
  async users(search) {
    let q = adminClient().from("profiles").select("*").order("created_at", { ascending: false }).limit(500);
    if (search) q = q.ilike("email", `%${search.replace(/[\\%_]/g, "\\$&")}%`);
    const res = check(await q);
    return (res.data as ProfileRow[]).map(toUser);
  },
  async setBlocked(id, blocked) {
    check(await adminClient().from("profiles").update({ is_blocked: blocked }).eq("id", id));
  },
  async logEmail(projectId, to, ok) {
    check(await adminClient().from("email_logs").insert({ project_id: projectId, recipient_email: to, ok }));
  },
};
