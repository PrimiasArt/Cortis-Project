import { signInDemo, signInGoogle } from "../../actions";
import { demoLogin, hasSupabase, safePath } from "@/lib/config";
import LoginForm from "./LoginForm";

export const metadata = { title: "Đăng nhập" };

export default async function Login({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = safePath(sp.next);
  return (
    <div className="card narrow">
      <h1>Đăng nhập</h1>
      {sp.error && <p className="notice error">Đăng nhập không thành công, vui lòng thử lại.</p>}
      {hasSupabase && <>
        <form action={signInGoogle} className="form">
          <input type="hidden" name="next" value={next} />
          <button className="btn">Tiếp tục với Google</button>
        </form>
        <p>hoặc</p>
        <LoginForm next={next} />
      </>}
      {demoLogin && (
        <form action={signInDemo} className="form">
          <input type="hidden" name="next" value={next} />
          <p>Chế độ chạy thử trên máy:</p>
          <button className="btn" name="role" value="fan">Vào với vai Fan</button>
          <button className="btn ghost" name="role" value="admin">Vào với vai Admin</button>
        </form>
      )}
      {!hasSupabase && !demoLogin && <p>Chức năng đăng nhập chưa được mở trên bản demo này.</p>}
    </div>
  );
}
