"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { capture } from "@/lib/analytics";

function LoginForm() {
  const sp = useSearchParams();
  const next = sp.get("next") || "/app/home";
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const supabase = createBrowserSupabase();
      const origin = window.location.origin;
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
          data: { display_name: name.trim() || undefined },
        },
      });
      if (error) throw error;
      setSent(true);
      capture("login_magic_link_requested", { email_domain: email.split("@")[1] });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-dvh flex flex-col px-6 py-12 max-w-md mx-auto">
      <Link href="/" className="text-zinc-500 text-sm mb-8">
        ← Back
      </Link>
      <h1 className="text-2xl font-semibold mb-2">Sign in</h1>
      <p className="text-zinc-400 mb-8">We&apos;ll email you a magic link — no password.</p>

      {sent ? (
        <p className="text-zinc-200">Check your inbox for the link.</p>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-500">Name</span>
            <input
              className="rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3 text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="How should we call you?"
              required
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-500">Email</span>
            <input
              type="email"
              className="rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3 text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          {err && <p className="text-red-400 text-sm">{err}</p>}
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-white text-black font-semibold py-4 disabled:opacity-50"
          >
            {loading ? "Sending…" : "Email me a link"}
          </button>
        </form>
      )}
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh flex items-center justify-center">
          <p className="text-zinc-400">Loading…</p>
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
