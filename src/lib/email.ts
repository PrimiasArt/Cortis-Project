import "server-only";
import { siteUrl } from "./config";
import type { Project } from "./types";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Trả về false nếu chưa cấu hình hoặc gửi lỗi; không làm hỏng thao tác duyệt bài. */
export async function sendApproved(to: string, project: Project): Promise<boolean> {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return false;
  const link = `${siteUrl}/projects/${project.slug}`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        to,
        subject: "Bài của bạn đã được xuất hiện trên trang chủ",
        html: `<p>Bài <strong>${esc(project.title)}</strong> đã được duyệt và xuất hiện trên trang chủ.</p><p><a href="${esc(link)}">Xem bài viết</a></p><p>18 EOMJI</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
