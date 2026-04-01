"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { capture } from "@/lib/analytics";

export default function OnboardingPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [timezone, setTimezone] = useState(
    typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "America/New_York"
  );
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await fetch("/api/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), timezone }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Could not create group");
      capture("group_created", { group_id: j.group?.id });
      router.replace("/app/home");
      router.refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="px-6 py-10 max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Start a group</h1>
      <p className="text-zinc-400 mb-8">Name it for your family — only members you invite will see it.</p>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-500">Group name</span>
          <input
            className="rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3 text-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="The Smiths"
            required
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
        {err && <p className="text-red-400 text-sm">{err}</p>}
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-white text-black font-semibold py-4 disabled:opacity-50"
        >
          {loading ? "Creating…" : "Create group"}
        </button>
      </form>
    </main>
  );
}
