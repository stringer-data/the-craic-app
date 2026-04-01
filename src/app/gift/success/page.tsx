"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function Inner() {
  const sp = useSearchParams();
  const router = useRouter();
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const sessionId = sp.get("session_id");
    if (!sessionId) {
      setErr("Missing session");
      return;
    }
    (async () => {
      const res = await fetch(`/api/gifts/resolve?session_id=${encodeURIComponent(sessionId)}`);
      const j = await res.json();
      if (!res.ok) {
        setErr("Payment is still processing — refresh in a moment.");
        return;
      }
      router.replace(`/gift/${j.giftId}/record`);
    })();
  }, [sp, router]);

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6">
      {err ? (
        <p className="text-red-400">{err}</p>
      ) : (
        <p className="text-zinc-400">Confirming payment…</p>
      )}
    </main>
  );
}

export default function GiftSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh flex items-center justify-center">
          <p className="text-zinc-400">Loading…</p>
        </main>
      }
    >
      <Inner />
    </Suspense>
  );
}
