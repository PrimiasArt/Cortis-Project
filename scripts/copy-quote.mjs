// Trang báo giá ở gốc repo (GitHub Pages dùng trực tiếp) được chép vào public/ để Vercel phục vụ ở "/".
import { cpSync, mkdirSync } from "node:fs";

mkdirSync("public", { recursive: true });
cpSync("index.html", "public/index.html");
cpSync("assets", "public/assets", { recursive: true });
