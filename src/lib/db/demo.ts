import { CATEGORIES, type Category, type Project, type User } from "../types";
import type { Repo } from "./index";

/** Kho dữ liệu trong bộ nhớ để chạy thử; mất khi khởi động lại server. */
type Store = { projects: Project[]; users: User[] };

function poster(title: string, i: number) {
  const [from, to, pop] = [
    ["#ff6a13", "#7a1300", "#ffd9a8"], ["#1b1035", "#ff4d6d", "#ffd166"], ["#00343a", "#ff8a3d", "#c8fff4"],
    ["#2b0a3d", "#ff6a13", "#f6c6ff"], ["#0b1d51", "#ff9e64", "#a8d8ff"], ["#3a0d0d", "#ffb703", "#fff1c1"],
    ["#101010", "#ff5400", "#ffffff"],
  ][i % 7];
  const rings = [150, 220, 290, 360].map((r) => `<circle cx="${180 + i * 75}" cy="330" r="${r}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient><radialGradient id="o"><stop stop-color="${pop}"/><stop offset="1" stop-color="${pop}" stop-opacity="0"/></radialGradient></defs><rect width="800" height="1000" fill="url(#g)"/><circle cx="${620 - i * 70}" cy="${230 + (i % 3) * 90}" r="330" fill="url(#o)" opacity=".75"/><g fill="none" stroke="${pop}" stroke-opacity=".35" stroke-width="2">${rings}</g><text x="400" y="600" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="430" font-weight="900" letter-spacing="-24" fill="#fff" fill-opacity=".92">18</text><text x="48" y="80" font-family="Arial,sans-serif" font-size="28" letter-spacing="8" fill="#fff">SAMPLE POSTER</text></svg>`;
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
