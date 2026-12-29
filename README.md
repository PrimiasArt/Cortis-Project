# Website 18 EOMJI — gói 1 (Next.js + Supabase + R2 + Resend)

    npm install
    npm run dev      # không có .env.local = chế độ demo, có nút đăng nhập thử Fan/Admin

Web ở `/pack1`; `/` là trang báo giá (`index.html`).

## Đưa lên chạy thật
1. Supabase: tạo project, chạy `supabase/schema.sql`; bật provider Google và Email; thêm
   `https://<domain>/auth/callback**` vào Authentication > URL Configuration > Redirect URLs.
2. Cloudflare R2: tạo bucket, bật domain công khai, tạo API token Object Read & Write.
3. Resend: xác minh domain (SPF, DKIM) rồi lấy API key. Nên dùng Resend làm SMTP cho Supabase Auth
   vì SMTP mặc định của Supabase giới hạn rất thấp.
4. Vercel: nhập biến môi trường theo `.env.example`, deploy lại.
5. Đăng nhập 1 lần rồi cấp quyền admin bằng câu SQL cuối file `schema.sql`.

Lưu ý: Vercel Hobby chỉ dành cho dự án phi thương mại; nếu vướng điều khoản thì dùng gói trả phí
hoặc chuyển sang Cloudflare (cần thay `sharp` vì không chạy trên Workers).
