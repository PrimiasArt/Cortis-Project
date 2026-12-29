"use client";

import { useActionState } from "react";
import { signInEmail, type FormState } from "../../actions";

export default function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signInEmail, {});
  return (
    <form action={action} className="form">
      <input type="hidden" name="next" value={next} />
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <button className="btn ghost" disabled={pending}>Gửi link đăng nhập</button>
      {state.error && <p className="notice error">{state.error}</p>}
      {state.message && <p className="notice">{state.message}</p>}
    </form>
  );
}
