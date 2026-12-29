"use client";

import { startTransition, useActionState, useState } from "react";
import { saveProject, type FormState } from "@/app/actions";
import { CATEGORIES, PROGRESS, type Project } from "@/lib/types";

const LIMIT = 1024 * 1024;

/** Thu nhỏ và nén sang WebP ngay trên trình duyệt cho đến khi ≤ 1MB. */
async function compress(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  for (const [size, quality] of [[1600, 0.85], [1600, 0.7], [1280, 0.7], [1000, 0.65]]) {
    const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", quality));
    if (blob && blob.size <= LIMIT) {
      const ext = blob.type.split("/")[1]; // Safari cũ trả về PNG
      return new File([blob], `poster.${ext}`, { type: blob.type });
    }
  }
  throw new Error("Không nén được ảnh xuống dưới 1MB.");
}

export default function ProjectForm({ project }: { project?: Project }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProject, {});
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState(project?.thumb_url ?? "");
  const [imageError, setImageError] = useState("");
  const [busy, setBusy] = useState(false);

  async function pick(file?: File) {
    setImage(null);
    setImageError("");
    if (!file) return;
    setBusy(true);
    try {
      const out = await compress(file);
      setImage(out);
      setPreview(URL.createObjectURL(out));
    } catch {
      setImageError("Không đọc hoặc nén được ảnh này. Hãy chọn ảnh JPG, PNG hoặc WebP khác.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      className="form card"
      // Dùng onSubmit để React không xoá trắng form khi server báo lỗi.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        if (image) data.set("image", image);
        else data.delete("image");
        startTransition(() => action(data));
      }}
    >
      {project && <input type="hidden" name="id" value={project.id} />}
      <label>Tên Project<input name="title" required maxLength={120} defaultValue={project?.title} /></label>
      <label>Loại hình
        <select name="category" required defaultValue={project?.category ?? ""}>
          <option value="" disabled>— Chọn —</option>
          {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <label>Địa điểm & Quốc gia
        <input name="location_country" required maxLength={120} defaultValue={project?.location_country} />
      </label>
      <label>Trạng thái project
        <select name="project_status" required defaultValue={project?.project_status ?? ""}>
          <option value="" disabled>— Chọn —</option>
          {Object.entries(PROGRESS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </label>
      <label>Link nguồn / chi tiết
        <input name="source_url" type="url" required placeholder="https://" maxLength={500} defaultValue={project?.source_url} />
      </label>
      <label>Hình ảnh (Poster / Billboard){project && " — bỏ trống nếu giữ ảnh cũ"}
        <input name="image" type="file" accept="image/jpeg,image/png,image/webp" required={!project}
          onChange={(e) => pick(e.target.files?.[0])} />
        <small>Ảnh lớn được tự động nén về tối đa 1MB.</small>
      </label>
      {preview && <img className="preview" src={preview} alt="Xem trước ảnh" />}
      {(imageError || state.error) && <p className="notice error" role="alert">{imageError || state.error}</p>}
      <button className="btn" disabled={pending || busy || Boolean(imageError)}>
        {busy ? "Đang nén ảnh…" : pending ? "Đang gửi…" : project ? "Lưu thay đổi" : "Gửi project"}
      </button>
    </form>
  );
}
