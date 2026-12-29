import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { CATEGORIES, MODERATION } from "@/lib/types";

export const metadata = { title: "Bài của tôi" };

export default async function MyProjects({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser("/pack1/my-projects");
  const { items } = await db.list({ authorId: user.id, pageSize: 200 });
  return (
    <>
      <h1>Bài của tôi</h1>
      {(await searchParams).saved && <p className="notice">Đã lưu. Bài đang chờ admin duyệt.</p>}
      {items.length === 0 && <p className="empty">Bạn chưa gửi project nào. <Link href="/pack1/submit">Gửi ngay</Link></p>}
      <ul className="list">
        {items.map((p) => (
          <li key={p.id} className="card item">
            <img src={p.thumb_url} alt="" />
            <div>
              <h2><Link href={`/pack1/projects/${p.slug}`}>{p.title}</Link></h2>
              <p>{CATEGORIES[p.category]} · <strong className={p.moderation_status}>{MODERATION[p.moderation_status]}</strong></p>
              {p.rejection_reason && <p>Lý do: {p.rejection_reason}</p>}
              <Link href={`/pack1/my-projects/${p.id}`} className="btn ghost">Sửa</Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
