"use client";

import { useEffect, useState } from "react";

export function PwaNudge({ show }: { show: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!show) return;
    const dismissed = localStorage.getItem("pwa_nudge_dismissed");
    const installed = window.matchMedia("(display-mode: standalone)").matches;
    if (!dismissed && !installed) setVisible(true);
  }, [show]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-sm text-zinc-300 z-40">
      <div className="flex justify-between gap-3">
        <p>Add Story Wars to your Home Screen for quicker access.</p>
        <button
          type="button"
          className="text-zinc-500 shrink-0"
          onClick={() => {
            localStorage.setItem("pwa_nudge_dismissed", "1");
            setVisible(false);
          }}
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
