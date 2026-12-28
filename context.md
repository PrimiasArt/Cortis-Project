# PROJECT CONTEXT — WEBSITE "18 EOMJI"

> File ngữ cảnh tổng hợp (cập nhật **28/12/2026**) dùng để đưa trực tiếp cho AI Vibe Coding Agent (Cursor, Antigravity, Claude Code, Windsurf, Lovable, Bolt...).  
> Nguồn gốc: Brief PDF `PROJECT_WEBSITE__18_EOMJI_.pdf` + thông số báo giá, hạ tầng & quyết định đã chốt trong quá trình làm việc.

---

## 1. Tổng quan dự án (Project Overview)

- **Tên dự án:** Website Tổng hợp Project Sinh Nhật 18 Tuổi của **SEONG HYEON (Cortis)** — tên ngắn: **`18 EOMJI`**
- **Mục tiêu:** Tạo không gian lưu trữ và trưng bày toàn bộ các hoạt động mừng sinh nhật 18 tuổi của Idol từ cộng đồng fan trên toàn thế giới.
- **Đối tượng người dùng:**
  1. **Fan / Người nộp project:** Đăng nhập, gửi thông tin project, theo dõi trạng thái duyệt, chỉnh sửa bài đã gửi.
  2. **Người xem:** Duyệt danh sách project theo danh mục, xem chi tiết từng project (chủ yếu dùng điện thoại).
  3. **Admin:** Kiểm duyệt bài nộp (`Pending` → `Approved` / `Rejected`), quản lý bài đăng và danh sách user.
- **Quy mô dự kiến:** ~**1.000 submissions** kèm ảnh · ~**300 users** nộp bài.
- **Vòng đời vận hành:** **12 tháng** kể từ lúc lên sóng (*sau 1 năm có thể xuất thành bản lưu trữ tĩnh — static archive — miễn phí hosting, chỉ gia hạn tên miền nếu muốn giữ làm kỷ niệm*).
- **Đơn vị thực hiện / Credit:** **Chillbeats Studio** (kèm logo **NKI**)
- **Email liên hệ:** `huynhphuongnam65@gmail.com` · `nht.tam131@gmail.com`

---

## 2. Tài sản & trạng thái repository hiện tại

- **GitHub Repository (Public):** `https://github.com/PrimiasArt/Cortis-Project` (nhánh `main`)
- **Trang báo giá đang live (GitHub Pages):** `https://primiasart.github.io/Cortis-Project/` (commit `45487da`)
- **File hiện có trong repo:**
  - `index.html` — **Trang báo giá tương tác gửi khách** *(không phải mã nguồn website "18 EOMJI")*.
  - `assets/nki-logo.png` — Logo **NKI** gốc (256×256 PNG, nền trắng bo góc, viền xám, chữ NKI xanh ngọc).
- **Lưu ý quan trọng cho Agent:** Trước khi scaffold ứng dụng web thật, hãy hỏi người dùng muốn tạo **repo mới**, **nhánh mới**, hay chuyển `index.html` báo giá sang `docs/quote.html` để tránh ghi đè trang báo giá đang live.

---

## 3. UI/UX & Design Guidelines

- **Phong cách hình ảnh (Visual Style):** Chuyên nghiệp, năng động, tối giản nhưng có điểm nhấn.
- **Bố cục (Layout):** Dạng **Grid / Bento Box** (tương tự Instagram Profile nhưng tùy biến cao cấp hơn; moodboard trang 2 của brief dùng các ô poster/thẻ có độ tương phản cao, nổi bật typography).
- **Màu sắc chủ đạo:** Dự kiến **cam** kết hợp khoảng **trắng / đen** tạo chiều sâu — **`[TBD: chưa chốt mã Hex chính thức]`**.
- **Font chữ:** Cần hỗ trợ đầy đủ **Tiếng Việt / Tiếng Anh / Tiếng Hàn** — **`[TBD: chưa chốt bộ font]`**.
- **Responsive (ưu tiên Mobile-first vì đa số fan dùng điện thoại):**
  - **Desktop:** Lưới **2 cột**.
  - **Mobile:** Thu về **1 cột dọc**.
- **Hiệu ứng & tương tác:**
  - Hiệu ứng **hover sáng nhẹ** khi rê chuột vào các ô project (mượt mà, hiện đại).
  - Click vào ô project → **chuyển sang trang chi tiết riêng** (`/projects/[id-or-slug]`), **KHÔNG dùng popup/modal**.

---

## 4. Cấu trúc website & Yêu cầu chức năng

### A. Trang chủ (Homepage - Gallery)
- Hiển thị danh sách các project có trạng thái **`APPROVED`** dưới dạng Grid/Bento Box.
- Mỗi ô hiển thị tối thiểu: **Ảnh Poster**, **Tên Project**, **Loại hình (Category)**.
- **Bộ lọc (Filter)** theo đúng **7 Categories chuẩn** *(theo mục 6 trang 3 của brief)*:
  1. `LED Screen`
  2. `Charity` *(Thiện nguyện)*
  3. `Coffee Event/Offline`
  4. `Ads` *(SNS / YouTube / Newspaper)*
  5. `Gift`
  6. `Transport` *(Máy bay, Tàu điện ngầm, Xe bus)*
  7. `Special` *(Drone, Star/Land, Fireworks...)*
- Hỗ trợ lazy loading ảnh, phân trang hoặc tải thêm mượt mà để không lag khi đạt ~1.000 bài.

### B. Cổng nộp bài (Submission Form)
- **Tất cả 6 trường đều BẮT BUỘC (`required`):**
  1. **Tên Project** (`project_name`)
  2. **Loại hình** (`category` — Dropdown chọn 1 trong 7 categories chuẩn)
  3. **Địa điểm & Quốc gia** (`location_country`)
  4. **Trạng thái project** (`project_status`: `Đã hoàn thành` / `Đang thực hiện`)
  5. **Link nguồn / Link chi tiết** (`source_url` — validate URL `http://` hoặc `https://`)
  6. **Tải lên hình ảnh** (`image` — Upload Poster / Billboard design)
- **Ràng buộc ảnh upload:**
  - Dung lượng tối đa: **1MB / file ảnh**.
  - Hệ thống phải **tự động nén & resize ảnh** (ưu tiên xuất WebP) để tối ưu tốc độ tải trang.
  - **`[TBD: Chỉ cho phép JPG/PNG/WebP hay cả GIF/video ngắn — hiện khuyến nghị JPG/PNG/WebP ≤ 1MB.]`**
- **Sau khi gửi:** Lưu ở trạng thái kiểm duyệt **`PENDING`**, KHÔNG hiển thị ra trang chủ cho đến khi Admin duyệt.

### C. Trang chi tiết Project (Single Project Page)
- Route riêng (không popup): `/projects/[slug]` hoặc `/projects/[id]`.
- Hiển thị ảnh Poster chất lượng cao + đầy đủ thông tin (Tên, Category, Địa điểm/Quốc gia, Trạng thái, Link nguồn mở tab mới có `rel="noopener noreferrer"`).
- Nên có nút quay lại Gallery và nút chia sẻ link (copy URL + Open Graph meta tags để chia sẻ lên X/Facebook/Threads đẹp).

### D. Tài khoản User (~300 user) & Chỉnh sửa bài sau khi gửi
- Cần hệ thống quản lý khoảng **~300 tài khoản user** nộp bài.
- Người nộp bài có quyền **xem lại danh sách bài đã gửi và chỉnh sửa bài của chính mình**.
- **Giải pháp khuyến nghị:** Đăng nhập **Google OAuth** + trang **"Bài của tôi"** (an toàn, không cần lưu mật khẩu tự code, giảm tải gửi email mã xác nhận).
- *Phương án thay thế trong brief:* gửi mã ID chỉnh sửa qua email — **`[TBD: chốt phương án chính thức với khách]`**.
- Quy tắc chỉnh sửa gợi ý: Khi user sửa bài đã `APPROVED`, cân nhắc đưa về `PENDING` để Admin duyệt lại (hoặc giữ nguyên tùy khách chốt).

### E. Admin Dashboard (Hệ thống kiểm duyệt)
- **Tự xây ngay trong web** (`/admin`) để **tránh tốn phí Airtable hằng tháng**.
- Bảo vệ bằng phân quyền `role = ADMIN` (kiểm tra phía server/DB, không chỉ ẩn UI).
- Chức năng chính:
  - Danh sách bài theo tab/filter: `PENDING`, `APPROVED`, `REJECTED`.
  - Nút **Approve** (Duyệt → hiện lên trang chủ + gửi email thông báo) và **Reject** (Từ chối + lý do tùy chọn).
  - Xem/tìm kiếm/chỉnh sửa/xóa ~1.000 bài đăng và quản lý danh sách ~300 user (khóa tài khoản spam nếu cần).

### F. Luồng thông báo Email tự động
- **Bắt buộc:** Sau khi Admin bấm **Approve**, hệ thống **tự động gửi email** cho tác giả với nội dung thông báo *"Bài của bạn đã được xuất hiện trên trang chủ"* kèm link trực tiếp tới trang chi tiết project.
- **Tùy chọn:** Email xác nhận đã tiếp nhận bài (`PENDING`), email thông báo từ chối (`REJECTED`), email mã ID chỉnh sửa (nếu dùng cơ chế mã ID).
- **Kỹ thuật:** Dùng **Resend** (miễn phí `100 email/ngày`, `3.000 email/tháng`), cấu hình DNS (`SPF`, `DKIM`, `DMARC`) để vào inbox.

### G. Dữ liệu mẫu kiểm thử
- Chuẩn bị **5–10 bài mẫu** gồm ảnh chất lượng cao và text thực tế (tên ngắn/dài, địa điểm nhiều quốc gia, đủ 7 categories) để kiểm thử layout Desktop 2 cột & Mobile 1 cột chống vỡ giao diện.

---

## 5. Đề xuất kiến trúc & Tech Stack

Thiết kế sao cho **một codebase duy nhất** chạy tốt trên cả 3 gói hạ tầng:

| Thành phần | Gợi ý kỹ thuật | Lý do |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, TypeScript)** + **Tailwind CSS** | Tối ưu SEO/Open Graph khi share link sinh nhật, hỗ trợ route riêng `/projects/[slug]`, `/submit`, `/my-projects`, `/admin`. *(Nếu chỉ dùng Cloudflare Pages thuần tĩnh + SPA: React + Vite.)* |
| **Database & Auth** | **PostgreSQL** qua **Supabase** (Gói 1 & 3) hoặc **PostgreSQL + Auth (Better Auth / Auth.js)** chạy Docker (Gói 2) | Dễ quản lý ~1.000 bản ghi & ~300 user, có Row Level Security (RLS) tách chặt quyền `USER` và `ADMIN`. |
| **Lưu trữ ảnh & CDN** | **Cloudflare R2** (S3-compatible API) | Miễn phí **10 GB lưu trữ**, 10 triệu lượt đọc/tháng và **0đ phí egress tải ảnh trực tiếp** — ~1.000 ảnh WebP chỉ chiếm ~200–500 MB. |
| **Nén / tối ưu ảnh** | Client-side (`browser-image-compression` / Canvas → WebP) + Server validate/nén (`sharp` nếu Node) | Đảm bảo đầu vào ≤ 1MB, đầu ra nhẹ, nhanh trên mobile 4G/5G. |
| **Email tự động** | **Resend** (React Email / HTML template) | Free tier **100 mail/ngày, 3.000 mail/tháng** đủ dư cho 1.000 bài duyệt. |
| **Bảo mật cơ bản** | Validate Zod (client + server), kiểm tra MIME thật của file ảnh, rate limit form nộp bài, sanitize URL, ẩn key server | Chống spam upload và tấn công XSS/CSRF cơ bản. |

### Schema cơ sở dữ liệu gợi ý (PostgreSQL)

```sql
create type user_role as enum ('USER', 'ADMIN');
create type project_status as enum ('COMPLETED', 'ONGOING');
create type moderation_status as enum ('PENDING', 'APPROVED', 'REJECTED');

create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  display_name text,
  avatar_url text,
  role user_role not null default 'USER',
  is_blocked boolean not null default false,
  created_at timestamptz not null default now()
);

create table categories (
  id serial primary key,
  slug text unique not null,     -- 'led-screen', 'charity', 'coffee-event-offline', 'ads', 'gift', 'transport', 'special'
  label text not null,
  sort_order int not null default 0
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  author_id uuid not null references users(id),
  title text not null,
  category_id int not null references categories(id),
  location_country text not null,
  project_status project_status not null,
  source_url text not null,
  image_url text not null,          -- URL ảnh tối ưu (WebP trên R2)
  image_thumb_url text,             -- Thumbnail nhẹ cho Gallery
  moderation_status moderation_status not null default 'PENDING',
  rejection_reason text,
  approved_at timestamptz,
  approved_by uuid references users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table email_logs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete set null,
  recipient_email text not null,
  email_type text not null,         -- 'APPROVED' | 'REJECTED' | 'SUBMITTED'
  provider_message_id text,
  sent_at timestamptz not null default now()
);

create index idx_projects_public on projects (moderation_status, category_id, approved_at desc);
create index idx_projects_author on projects (author_id, created_at desc);
```

---

## 6. Bối cảnh ngân sách, hạ tầng & thuế (đã kiểm tra ngày 28/12/2026)

> Tỷ giá quy đổi tham khảo: **1 USD = 26.100đ** (Vietcombank bán ra ngày 28/12/2026).

### 3 gói báo giá dự án (12 tháng)

| Gói | Tiền công (1 lần) | Hạ tầng Hosting / DB / Email (12 tháng) | Băng thông & lưu ý chính | Bảo trì tùy chọn (12 tháng) |
| :--- | ---: | :--- | :--- | ---: |
| **Gói 1: Tiết kiệm** | **3.000.000đ** | **0đ** *(Cloud Free Tier: CF Pages / Vercel Hobby + Supabase Free + R2 + Resend)* | Vercel Hobby **100 GB/th** *(phi thương mại)* hoặc CF Pages **static không giới hạn** (100k API req/ngày); DB **500 MB**, **5 GB egress**, **50k MAU**. *Hạn chế: Supabase Free tự pause sau 7 ngày nhàn rỗi, không backup tự động, chạm trần sẽ khóa đến kỳ sau.* | 1.000.000đ |
| **Gói 2: Tiêu chuẩn** ★ | **6.000.000đ** | **2.988.000đ** chưa VAT *(AZDIGI X-Platinum VPS — Tăng Tốc 3)* · KM mã `HELLO2027_35OFF` (-35% đến **09/01/2027**) còn **1.942.800đ** | **2 vCPU**, **2 GB RAM**, **25 GB NVMe**, cổng mạng **1 Gbps**, băng thông **không giới hạn** *(fair-use)*, ping VN ~5–30ms, backup tuần (2 bản), SLA **99,9%**. Có thể nâng lên *Tăng Tốc 4* (4 vCPU/4 GB — 339k/th chưa VAT). | 2.400.000đ |
| **Gói 3: Cao cấp** | **10.000.000đ** | **~14.094.000đ** *(Vercel Pro 20 USD/th + Supabase Pro 25 USD/th = 540 USD/năm)* | Vercel Pro **1 TB/th** (+10M Edge req); Supabase Pro **8 GB DB**, **100 GB file storage**, **250 GB egress** (+250 GB cached), **100k MAU**, backup **hằng ngày (7 ngày)**, không ngủ đông, Spend Cap bật mặc định. | 4.800.000đ |

*(Cả 3 gói đều dùng chung **Cloudflare R2 Free** cho ảnh: 10 GB miễn phí, **0đ egress trực tiếp** + **Resend Free**.)*

### Tên miền thực tế (đăng ký lẻ đúng 1 năm)
- **`.com` (Cloudflare Registrar):** `11,17 USD/năm` ≈ **`292.000đ/năm`** *(giá gốc sau đợt Verisign tăng từ 01/11/2026; free ẩn WHOIS)*.
- **`.com` (Tenten.vn):** `329.000đ/năm` *(giá sale năm đầu từ 449k, chưa VAT; 100% chịu VAT)*.
- **`.vn` (Mắt Bão / Tenten.vn):** `550.000đ` chưa VAT → **`558.000đ`** (VAT 8%) / **`560.000đ`** (VAT 10%); gia hạn `458k`/`460k`. *(100k lệ phí + 350k duy trì KCT; chỉ 100k phí DV quản trị chịu VAT.)*
- **`.io.vn` (Tenten.vn):** `40.000đ` chưa VAT → **`40.800đ`** (VAT 8%) / **`41.000đ`** (VAT 10%). *(Mắt Bão: 51,6k / 52k.)*

### Lưu ý VAT quan trọng (Việt Nam — cuối 2026 / đầu 2027)
- Theo **Công văn `21279/BTC-CST` (25/12/2026)**: chính sách giảm thuế GTGT còn **8%** (NQ `204/2025/QH15`, NĐ `174/2025/NĐ-CP`) **hết hiệu lực ngày 31/12/2026**. Từ **01/01/2027**, thuế suất GTGT dịch vụ chịu thuế quay về **10%**. Mức thuế tính theo **thời điểm xuất hóa đơn**.
- **Tiền công phần mềm / thiết kế web:** thường thuộc nhóm **Không chịu thuế GTGT (KCT)** khi tách rõ mục trong hợp đồng; dịch vụ bảo trì thông thường chịu VAT (`8%` / `10%`).
- **Thông tư `149/2026/TT-BTC`:** miễn lệ phí/phí duy trì tên miền `.vn` giai đoạn 01/01/2027–31/12/2030 cho một số đối tượng ưu tiên (như `.biz.vn` cho DN mới, `.id.vn` cho công dân 18–23 tuổi).
- **Freelancer / cá nhân:** không xuất hóa đơn GTGT khấu trừ (khách doanh nghiệp chi ≥ 2tr/lần lưu ý khấu trừ 10% TNCN tại nguồn). Cloud/Domain nước ngoài lưu ý phí thẻ (~2–3%) và thuế nhà thầu (FCT) nếu khách là doanh nghiệp VN.

---

## 7. Danh sách câu hỏi mở `[TBD]` cần chốt trước khi code Production

1. **Mã màu Hex chính thức** *(tông cam/trắng/đen)* và **bộ Font chữ** *(hỗ trợ VI / EN / KR)*.
2. **Ngôn ngữ giao diện website:** Tiếng Việt, Tiếng Anh, hay đa ngôn ngữ (`VI / EN / KR`) cho fan toàn cầu?
3. **Định dạng file upload:** Chỉ nhận ảnh tĩnh (`JPG/PNG/WebP` ≤ 1MB) hay cả `GIF`? *(Video ngắn không khuyến nghị ở mức 1MB.)*
4. **Cơ chế đăng nhập & sửa bài:** Google OAuth + trang *"Bài của tôi"* hay gửi mã ID chỉnh sửa qua email?
5. **Quy tắc khi user sửa bài đã duyệt:** Tự động cập nhật ngay hay quay lại `PENDING` để Admin duyệt lại?
6. **Email thông báo:** Có gửi thêm email khi nộp bài thành công / khi bị từ chối không, và giới hạn email/ngày kỳ vọng?
7. **Gói hạ tầng & tên miền chính thức:** Chọn Gói 1 (Free), Gói 2 (AZDIGI VPS) hay Gói 3 (Vercel + Supabase Pro); mua domain nào?
8. **Dữ liệu mẫu:** Cung cấp **5–10 bài mẫu** thực tế để test chống vỡ layout.
9. **Vị trí lưu code:** Tạo repo mới hay đặt app trong `PrimiasArt/Cortis-Project` (giữ riêng trang báo giá `index.html` hiện tại)?

---

## 8. Lộ trình triển khai gợi ý cho Agent Vibe Code (Prompt Start)

Khi bắt đầu trong app agent vibe code, yêu cầu làm lần lượt theo các bước sau:

1. **Khởi tạo project & Design Tokens:** Dựng khung Next.js (App Router, TypeScript, Tailwind), cấu hình font hỗ trợ tiếng Việt/Hàn/Anh, bảng màu cam/trắng/đen qua CSS variables (dễ đổi sau khi khách chốt Hex).
2. **Database, Auth & phân quyền:** Tạo schema SQL (`users`, `categories`, `projects`, `email_logs`), seed sẵn 7 categories chuẩn + 5–10 project mẫu (`APPROVED` và `PENDING`), thiết lập Google OAuth + bảo vệ quyền `USER` / `ADMIN` ở server/DB.
3. **Upload & nén ảnh WebP (≤ 1MB):** Làm endpoint upload R2 (hoặc mock local adapter khi dev) kèm nén/resize WebP, tạo thumbnail nhẹ cho Gallery, validate kích thước & MIME.
4. **Trang chủ Bento Gallery + Trang chi tiết:** Lưới Desktop **2 cột**, Mobile **1 cột**, filter theo 7 categories, hover sáng nhẹ, phân trang/lazy-load, click chuyển sang `/projects/[slug]` (**không popup**), đủ meta Open Graph.
5. **Submission Form & "Bài của tôi":** Form 6 trường bắt buộc (validate đầy đủ), mặc định lưu `PENDING`, trang `/my-projects` cho phép user xem trạng thái & sửa bài của mình.
6. **Admin Dashboard & Email duyệt bài:** Trang `/admin` lọc `PENDING / APPROVED / REJECTED`, duyệt/từ chối bài, quản lý user; khi nhấn **Approve**, gọi **Resend** gửi email HTML thông báo kèm link bài viết và ghi `email_logs`.
7. **QA & Deploy:** Kiểm thử responsive Mobile (~360px) & Desktop với 5–10 bài mẫu, kiểm tra phân quyền (user thường không truy cập được `/admin` hoặc sửa bài người khác), kiểm tra giới hạn 1MB & link nguồn an toàn, gắn domain + SSL + DNS email.
