"use client";

import { useEffect } from "react";

/** Đưa vị trí con trỏ trong thẻ vào biến CSS để tạo vệt sáng và nghiêng 3D (chỉ với chuột). */
export default function Spotlight() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(".tile");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", ((e.clientX - r.left) / r.width).toFixed(3));
      el.style.setProperty("--y", ((e.clientY - r.top) / r.height).toFixed(3));
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return null;
}
