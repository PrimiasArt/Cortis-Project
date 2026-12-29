"use client";

import { useState } from "react";

export default function CopyLink() {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="btn ghost" onClick={async () => {
      await navigator.clipboard.writeText(location.href);
      setDone(true);
    }}>
      {done ? "Đã copy link" : "Chia sẻ (copy link)"}
    </button>
  );
}
