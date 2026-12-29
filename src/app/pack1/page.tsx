import Link from "next/link";
import { db } from "@/lib/db";
import { CATEGORIES, type Category } from "@/lib/types";

const PAGE_SIZE = 20;

export default async function Home({ searchParams }: { searchParams: Promise<{ c?: string; page?: string }> }) {
  const sp = await searchParams;
  const category = sp.c && Object.hasOwn(CATEGORIES, sp.c) ? (sp.c as Category) : undefined;
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);
  const { items, total } = await db.list({ status: "APPROVED", category, page, pageSize: PAGE_SIZE });
  const pages = Math.ceil(total / PAGE_SIZE);
  const href = (p: number) => `/pack1?${new URLSearchParams({ ...(category && { c: category }), page: String(p) })}`;

  return (
    <>
      <section className="hero">
        <h1>Happy 18th, <span>Seong Hyeon</span></h1>
        <p>Các project mừng sinh nhật từ cộng đồng fan khắp thế giới.</p>
      </section>
      <nav className="chips" aria-label="Lọc theo loại hình">
        <Link href="/pack1" className={category ? "" : "on"}>Tất cả</Link>
        {Object.entries(CATEGORIES).map(([k, v]) =>
          <Link key={k} href={`/pack1?c=${k}`} className={category === k ? "on" : ""}>{v}</Link>)}
      </nav>
      {items.length === 0 && <p className="empty">Chưa có project nào ở mục này.</p>}
      <div className="grid">
        {items.map((p) => (
          <Link key={p.id} href={`/pack1/projects/${p.slug}`} className="tile">
            <img src={p.thumb_url} alt={p.title} loading="lazy" />
            <div>
              <span className="tag">{CATEGORIES[p.category]}</span>
              <h2>{p.title}</h2>
            </div>
          </Link>
        ))}
      </div>
      {pages > 1 && (
        <nav className="pager">
          {page > 1 && <Link href={href(page - 1)}>← Trước</Link>}
          <span>{page}/{pages}</span>
          {page < pages && <Link href={href(page + 1)}>Sau →</Link>}
        </nav>
      )}
    </>
  );
}
