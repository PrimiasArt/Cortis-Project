import Link from "next/link";

export default function NotFound() {
  return <div className="empty"><h1>Không tìm thấy trang</h1><Link href="/pack1">← Về gallery</Link></div>;
}
