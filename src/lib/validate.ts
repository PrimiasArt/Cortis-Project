import { z } from "zod";
import { CATEGORIES, PROGRESS, type Category } from "./types";

const text = (label: string, max: number) =>
  z.string().trim().min(1, `Vui lòng nhập ${label}.`).max(max, `${label} tối đa ${max} ký tự.`);

export const projectSchema = z.object({
  title: text("tên project", 120),
  category: z.enum(Object.keys(CATEGORIES) as [Category, ...Category[]], { error: "Vui lòng chọn loại hình." }),
  location_country: text("địa điểm & quốc gia", 120),
  project_status: z.enum(Object.keys(PROGRESS) as ["COMPLETED", "ONGOING"], { error: "Vui lòng chọn trạng thái." }),
  source_url: z.url({ protocol: /^https?$/, error: "Link phải bắt đầu bằng http:// hoặc https://" }).max(500),
});

export function slugify(title: string) {
  const base = title.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  return `${base || "project"}-${crypto.randomUUID().slice(0, 6)}`;
}
