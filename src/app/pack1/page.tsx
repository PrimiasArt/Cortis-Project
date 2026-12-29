import Link from "next/link";
import { db } from "@/lib/db";
import { CATEGORIES, type Category } from "@/lib/types";

const PAGE_SIZE = 20;

export default async function Home({ searchParams }: { searchParams: Promise<{ c?: string; page?: string }> }) {
  const sp = await searchParams;
  const category = sp.c && Object.hasOwn(CATEGORIES, sp.c) ? (sp.c as Category) : undefined;
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);
  const { items, total } = await db.list({ status: "APPROVED", category, page, pageSize: PAGE_SIZE });
  const approved = category ? (await db.list({ status: "APPROVED", pageSize: 1 })).total : total;
  const pages = Math.ceil(total / PAGE_SIZE);
  const href = (p: number) => `/pack1?${new URLSearchParams({ ...(category && { c: category }), page: String(p) })}`;

  return (
    <>
      <section className="hero">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <p className="eyebrow">SEONG HYEON · CORTIS · Fan project archive</p>
        <h1>
          <span className="line"><span>Happy 18th,</span></span>
          <span className="line"><span className="shine">Seong Hyeon</span></span>
        </h1>
        <p className="lead">Các project mừng sinh nhật từ cộng đồng fan khắp thế giới, gom về một nơi.</p>
        <div className="row">
          <a href="#gallery" className="btn">Khám phá gallery ↓</a>
          <Link href="/pack1/submit" className="btn ghost">Gửi project của bạn</Link>
        </div>
        <dl className="stats">
          <div><dt>Project đã lên sóng</dt><dd>{approved}</dd></div>
          <div><dt>Hạng mục</dt><dd>{Object.keys(CATEGORIES).length}</dd></div>
          <div><dt>Tuổi mới</dt><dd>18</dd></div>
        </dl>
      </section>
      <div className="marquee" aria-hidden="true">
        <div>
          {[0, 1].map((n) => (
            <span key={n}>{Object.values(CATEGORIES).map((v) => <b key={v}>{v} ✦</b>)}</span>
          ))}
        </div>
      </div>
      <nav id="gallery" className="chips" aria-label="Lọc theo loại hình">
        <Link href="/pack1" scroll={false} className={category ? "" : "on"}>Tất cả</Link>
        {Object.entries(CATEGORIES).map(([k, v]) =>
          <Link key={k} href={`/pack1?c=${k}`} scroll={false} className={category === k ? "on" : ""}>{v}</Link>)}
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
