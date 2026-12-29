import ProjectForm from "@/components/ProjectForm";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Gửi project" };

export default async function Submit() {
  const user = await requireUser("/pack1/submit");
  return (
    <>
      <h1>Gửi project</h1>
      <p>Tất cả các trường đều bắt buộc. Bài sẽ hiển thị sau khi được admin duyệt.</p>
      {user.isBlocked ? <p className="notice error">Tài khoản của bạn đang bị khoá.</p> : <ProjectForm />}
    </>
  );
}
