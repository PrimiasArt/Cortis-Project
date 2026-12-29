const env = process.env;

export const siteUrl =
  env.NEXT_PUBLIC_SITE_URL ||
  (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const hasSupabase = Boolean(
  env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_ANON_KEY && env.SUPABASE_SERVICE_ROLE_KEY,
);
export const hasR2 = Boolean(
  env.R2_ACCOUNT_ID && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY && env.R2_BUCKET && env.R2_PUBLIC_URL,
);
/** Đăng nhập thử không cần mật khẩu: tuyệt đối không bật trên bản deploy. */
export const demoLogin = !hasSupabase && env.NODE_ENV === "development";

/** Chỉ cho chuyển hướng nội bộ. */
export function safePath(value: unknown): string {
  return typeof value === "string" && /^\/(?![/\\])[\w\-/?=&%.]*$/.test(value) ? value : "/pack1";
}
