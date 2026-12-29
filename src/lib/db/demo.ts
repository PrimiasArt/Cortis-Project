import { CATEGORIES, type Category, type Project, type User } from "../types";
import type { Repo } from "./index";

/** Kho dữ liệu trong bộ nhớ để chạy thử; mất khi khởi động lại server. */
type Store = { projects: Project[]; users: User[] };

function poster(title: string, i: number) {
  const bg = ["#ff6a13", "#111111", "#ffffff"][i % 3];
  const fg = i % 3 === 2 ? "#111111" : "#ffffff";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="${bg}"/><text x="60" y="560" font-family="sans-serif" font-size="300" font-weight="900" fill="${fg}">18</text><text x="60" y="680" font-family="sans-serif" font-size="52" fill="${fg}">${title}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function seed(): Store {
  const places = ["Seoul, Hàn Quốc", "TP. Hồ Chí Minh, Việt Nam", "Tokyo, Nhật Bản", "Bangkok, Thái Lan",
    "New York, Hoa Kỳ", "Manila, Philippines", "Paris, Pháp"];
  const projects: Project[] = (Object.keys(CATEGORIES) as Category[]).map((category, i) => {
    const title = `Mẫu ${CATEGORIES[category].split("/")[0]}`;
    const at = new Date(Date.UTC(2026, 11, 20 - i)).toISOString();
    return {
      id: `seed-${i}`, slug: `mau-${category}`, author_id: "demo-fan", title, category,
      location_country: places[i], project_status: i % 2 ? "ONGOING" : "COMPLETED",
      source_url: "https://example.com", image_url: poster(title, i), thumb_url: poster(title, i),
      moderation_status: i === 6 ? "PENDING" : "APPROVED", rejection_reason: null,
      approved_at: i === 6 ? null : at, created_at: at, updated_at: at,
    };
  });
  return {
    projects,
    users: [
      { id: "demo-fan", email: "fan@example.com", displayName: "Fan thử", role: "USER", isBlocked: false },
      { id: "demo-admin", email: "admin@example.com", displayName: "Admin thử", role: "ADMIN", isBlocked: false },
    ],
  };
}

const g = globalThis as unknown as { eomjiDemo?: Store };
const store = () => (g.eomjiDemo ??= seed());

export const demoRepo: Repo = {
  async list({ status, category, authorId, search, page = 1, pageSize = 20 }) {
    const key = status === "APPROVED" ? "approved_at" : "created_at";
    const all = store().projects
      .filter((p) =>
        (!status || p.moderation_status === status) &&
        (!category || p.category === category) &&
        (!authorId || p.author_id === authorId) &&
        (!search || p.title.toLowerCase().includes(search.toLowerCase())))
      .sort((a, b) => (b[key] ?? "").localeCompare(a[key] ?? ""));
    return { items: all.slice((page - 1) * pageSize, page * pageSize), total: all.length };
  },
  async bySlug(slug) { return store().projects.find((p) => p.slug === slug) ?? null; },
  async byId(id) { return store().projects.find((p) => p.id === id) ?? null; },
  async insert(p) { store().projects.push(p); },
  async update(id, patch) {
    const p = store().projects.find((x) => x.id === id);
    if (p) Object.assign(p, patch);
  },
  async remove(id) { store().projects = store().projects.filter((p) => p.id !== id); },
  async countSince(authorId, iso) {
    return store().projects.filter((p) => p.author_id === authorId && p.created_at >= iso).length;
  },
  async user(id) { return store().users.find((u) => u.id === id) ?? null; },
  async ensureUser(id, email, displayName) {
    let u = await this.user(id);
    if (!u) store().users.push((u = { id, email, displayName, role: "USER", isBlocked: false }));
    return u;
  },
  async users(search) {
    return store().users.filter((u) => !search || u.email.toLowerCase().includes(search.toLowerCase()));
  },
  async setBlocked(id, blocked) {
    const u = await this.user(id);
    if (u) u.isBlocked = blocked;
  },
  async logEmail() {},
};
