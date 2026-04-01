"use client";

import { useState } from "react";
import Link from "next/link";

export default function GiftPage() {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function checkout() {
    setErr(null);
    setLoading(true);
    try {
      const res = await fetch("/api/checkout/gift", { method: "POST" });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Checkout unavailable");
      if (j.url) window.location.href = j.url;
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not start checkout");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-dvh flex flex-col px-6 py-12 max-w-md mx-auto">
      <Link href="/" className="text-zinc-500 text-sm mb-8">
        ← Back
      </Link>
      <h1 className="text-3xl font-semibold mb-4">Give your family a year of Story Wars</h1>
      <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
        One purchase unlocks a private group, curated prompts, and a voice message you record for
        your family before they join.
      </p>
      <p className="text-2xl font-semibold mb-8">$49</p>
      {err && <p className="text-red-400 text-sm mb-4">{err}</p>}
      <button
        type="button"
        onClick={checkout}
        disabled={loading}
        className="rounded-xl bg-white text-black font-semibold py-4 disabled:opacity-50"
      >
        {loading ? "Redirecting…" : "Checkout with Stripe"}
      </button>
    </main>
  );
}
