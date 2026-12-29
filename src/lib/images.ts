import "server-only";
import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import sharp from "sharp";
import { hasR2, hasSupabase } from "./config";

export const MAX_BYTES = 1024 * 1024;

const s3 = () =>
  new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID!, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY! },
  });

/** Kiểm tra nội dung thật của ảnh, nén WebP, tạo thumbnail rồi lưu. Ném Error có thông báo tiếng Việt. */
export async function saveImage(file: File): Promise<{ image_url: string; thumb_url: string }> {
  if (file.size > MAX_BYTES) throw new Error("Ảnh vượt quá 1MB.");
  const input = Buffer.from(await file.arrayBuffer());
  let full: Buffer, thumb: Buffer;
  try {
    const img = sharp(input, { limitInputPixels: 40_000_000 });
    const { format } = await img.metadata();
    if (!["jpeg", "png", "webp"].includes(format ?? "")) throw new Error("format");
    const make = (size: number, quality: number) =>
      img.clone().rotate().resize(size, size, { fit: "inside", withoutEnlargement: true }).webp({ quality }).toBuffer();
    [full, thumb] = await Promise.all([make(1600, 82), make(600, 75)]);
  } catch {
    throw new Error("Chỉ nhận ảnh JPG, PNG hoặc WebP hợp lệ.");
  }

  if (!hasR2) {
    // Chỉ chế độ demo được giữ ảnh trong bộ nhớ; chạy thật bắt buộc có R2.
    if (hasSupabase) throw new Error("Chưa cấu hình nơi lưu ảnh (R2).");
    const url = (b: Buffer) => `data:image/webp;base64,${b.toString("base64")}`;
    return { image_url: url(full), thumb_url: url(thumb) };
  }

  const id = crypto.randomUUID();
  const put = async (key: string, body: Buffer) => {
    await s3().send(new PutObjectCommand({
      Bucket: process.env.R2_BUCKET, Key: key, Body: body,
      ContentType: "image/webp", CacheControl: "public, max-age=31536000, immutable",
    }));
    return `${process.env.R2_PUBLIC_URL!.replace(/\/$/, "")}/${key}`;
  };
  const [image_url, thumb_url] = await Promise.all([put(`p/${id}.webp`, full), put(`t/${id}.webp`, thumb)]);
  return { image_url, thumb_url };
}

export async function deleteImages(...urls: string[]) {
  if (!hasR2) return;
  const prefix = `${process.env.R2_PUBLIC_URL!.replace(/\/$/, "")}/`;
  await Promise.allSettled(
    urls.filter((u) => u.startsWith(prefix)).map((u) =>
      s3().send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET, Key: u.slice(prefix.length) }))),
  );
}
