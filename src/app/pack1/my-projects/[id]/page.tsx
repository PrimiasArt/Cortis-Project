import { notFound } from "next/navigation";
import ProjectForm from "@/components/ProjectForm";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const metadata = { title: "Sửa project" };

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/pack1/my-projects/${id}`);
  const project = await db.byId(id);
  if (!project || (project.author_id !== user.id && user.role !== "ADMIN")) notFound();
  return (
    <>
      <h1>Sửa project</h1>
      {user.role !== "ADMIN" && <p>Sau khi lưu, bài sẽ được duyệt lại trước khi hiển thị.</p>}
      <ProjectForm project={project} />
    </>
  );
}
