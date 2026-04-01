"use client";

import { useEffect, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [timezone, setTimezone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const supabase = createBrowserSupabase();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const res = await fetch("/api/users/me", { method: "GET" }).catch(() => null);
      if (res?.ok) {
        const j = await res.json();
        setDisplayName(j.user?.display_name ?? "");
        setPhone(j.user?.phone ?? "");
        setTimezone(j.user?.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone);
      } else {
        setDisplayName(user.user_metadata?.display_name ?? "");
        setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
      }
      setLoading(false);
    })();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/users/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          display_name: displayName,
          phone: phone || null,
          timezone,
        }),
      });
      if (!res.ok) throw new Error("Save failed");
      setMsg("Saved");
    } catch {
      setMsg("Could not save");
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    const supabase = createBrowserSupabase();
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  if (loading) {
    return (
      <main className="px-6 py-10 max-w-md mx-auto">
        <p className="text-zinc-500">Loading…</p>
      </main>
    );
  }

  return (
    <main className="px-6 py-10 max-w-md mx-auto flex flex-col gap-8">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <form onSubmit={save} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-500">Display name</span>
          <input
            className="rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3 text-white"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-500">Phone (SMS)</span>
          <input
            className="rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3 text-white"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1…"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-500">Timezone</span>
          <input
            className="rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3 text-white"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
          />
        </label>
        {msg && <p className="text-sm text-zinc-400">{msg}</p>}
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-white text-black font-semibold py-4 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </form>
      <button
        type="button"
        onClick={signOut}
        className="text-zinc-500 text-sm underline self-start"
      >
        Sign out
      </button>
    </main>
  );
}
