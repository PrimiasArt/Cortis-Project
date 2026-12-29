import type { Metadata } from "next";
import { Be_Vietnam_Pro, Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import Spotlight from "@/components/Spotlight";
import { signOut } from "./actions";
import { currentUser } from "@/lib/auth";
import { hasSupabase, siteUrl } from "@/lib/config";
import "./globals.css";

const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "600", "700"], variable: "--font-body" });
const display = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "18 EOMJI — Project sinh nhật 18 tuổi SEONG HYEON", template: "%s · 18 EOMJI" },
  description: "Nơi lưu trữ các project fan mừng sinh nhật 18 tuổi của SEONG HYEON (Cortis).",
  openGraph: { siteName: "18 EOMJI", locale: "vi_VN", type: "website" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`}>
      <body>
        <Spotlight />
        <header className="top">
          <Link href="/pack1" className="brand">18 <span>EOMJI</span></Link>
          <nav>
            <Link href="/pack1/submit">Gửi project</Link>
            {user && <Link href="/pack1/my-projects">Bài của tôi</Link>}
            {user?.role === "ADMIN" && <Link href="/pack1/admin">Quản trị</Link>}
            {user
              ? <form action={signOut}><button className="link">Đăng xuất</button></form>
              : <Link href="/pack1/login">Đăng nhập</Link>}
          </nav>
        </header>
        {!hasSupabase && <p className="demo">Bản demo — dữ liệu mẫu, chưa kết nối cơ sở dữ liệu.</p>}
        <main>{children}</main>
        <footer>
          <img src="/assets/nki-logo.png" alt="NKI" width={36} height={36} />
          <span>Chillbeats Studio</span>
        </footer>
      </body>
    </html>
  );
}
