import Link from "next/link";
import { moderate } from "../../actions";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { CATEGORIES, MODERATION, type Moderation } from "@/lib/types";

export const metadata = { title: "Quản trị" };
const PAGE_SIZE = 30;

export default async function Admin({ searchParams }: { searchParams: Promise<{ s?: string; q?: string; page?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const status: Moderation = sp.s && Object.hasOwn(MODERATION, sp.s) ? (sp.s as Moderation) : "PENDING";
  const search = sp.q?.trim().slice(0, 100) || undefined;
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);
  const { items, total } = await db.list({ status, search, page, pageSize: PAGE_SIZE });
  const href = (p: number) => `/pack1/admin?${new URLSearchParams({ s: status, ...(search && { q: search }), page: String(p) })}`;

  return (
    <>
      <h1>Quản trị</h1>
      <nav className="chips">
        {Object.entries(MODERATION).map(([k, v]) =>
          <Link key={k} href={`/pack1/admin?s=${k}`} className={status === k ? "on" : ""}>{v}</Link>)}
        <Link href="/pack1/admin/users">Người dùng</Link>
      </nav>
      <form className="row search">
        <input type="hidden" name="s" value={status} />
        <input name="q" placeholder="Tìm theo tên project" defaultValue={search} />
        <button className="btn ghost">Tìm</button>
      </form>
      <p>{total} bài</p>
      <ul className="list">
        {items.map((p) => (
          <li key={p.id} className="card item">
            <img src={p.thumb_url} alt="" />
            <div>
              <h2><Link href={`/pack1/projects/${p.slug}`}>{p.title}</Link></h2>
              <p>{CATEGORIES[p.category]} · {p.location_country}</p>
              <p className="url">{p.source_url}</p>
              <form action={moderate} className="row">
                <input type="hidden" name="id" value={p.id} />
                {status !== "APPROVED" && <button className="btn" name="action" value="approve">Duyệt</button>}
                {status !== "REJECTED" && <>
                  <input name="reason" placeholder="Lý do từ chối (tuỳ chọn)" maxLength={500} />
                  <button className="btn ghost" name="action" value="reject">Từ chối</button>
                </>}
                <Link className="btn ghost" href={`/pack1/my-projects/${p.id}`}>Sửa</Link>
              </form>
              <details>
                <summary>Xoá bài</summary>
                <form action={moderate}>
                  <input type="hidden" name="id" value={p.id} />
                  <button className="btn danger" name="action" value="delete">Xác nhận xoá vĩnh viễn</button>
                </form>
              </details>
            </div>
          </li>
        ))}
      </ul>
      <nav className="pager">
        {page > 1 && <Link href={href(page - 1)}>← Trước</Link>}
        {page * PAGE_SIZE < total && <Link href={href(page + 1)}>Sau →</Link>}
      </nav>
    </>
  );
}
