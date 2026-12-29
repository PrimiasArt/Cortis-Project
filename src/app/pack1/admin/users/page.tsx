import Link from "next/link";
import { toggleBlock } from "../../../actions";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata = { title: "Người dùng" };

export default async function Users({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const admin = await requireAdmin();
  const search = (await searchParams).q?.trim().slice(0, 100) || undefined;
  const users = await db.users(search);
  return (
    <>
      <h1>Người dùng</h1>
      <p><Link href="/pack1/admin">← Duyệt bài</Link></p>
      <form className="row search">
        <input name="q" placeholder="Tìm theo email" defaultValue={search} />
        <button className="btn ghost">Tìm</button>
      </form>
      <ul className="list">
        {users.map((u) => (
          <li key={u.id} className="card row between">
            <span><strong>{u.displayName}</strong> · {u.email}{u.role === "ADMIN" && " · Admin"}{u.isBlocked && " · Đã khoá"}</span>
            {u.id !== admin.id && (
              <form action={toggleBlock}>
                <input type="hidden" name="id" value={u.id} />
                <input type="hidden" name="blocked" value={u.isBlocked ? "0" : "1"} />
                <button className="btn ghost">{u.isBlocked ? "Mở khoá" : "Khoá"}</button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
