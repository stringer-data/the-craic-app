"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { capture } from "@/lib/analytics";

export default function JoinPage() {
  const params = useParams();
  const router = useRouter();
  const code = String(params.code ?? "").toUpperCase();
  const [group, setGroup] = useState<{ groupId: string; name: string } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/invite/${code}`);
      if (!res.ok) {
        setErr("This invite link is not valid.");
        return;
      }
      const j = await res.json();
      setGroup({ groupId: j.groupId, name: j.name });
    })();
  }, [code]);

  async function join() {
    setJoining(true);
    setErr(null);
    try {
      const supabase = createBrowserSupabase();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push(`/login?next=/join/${code}`);
        return;
      }
      const res = await fetch(`/api/groups/${group!.groupId}/join`, { method: "POST" });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Could not join");
      }
      capture("member_joined", { group_id: group!.groupId, via: "invite_link" });
      router.push("/app/home");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Join failed");
    } finally {
      setJoining(false);
    }
  }

  return (
    <main className="min-h-dvh flex flex-col px-6 py-12 max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-2">You&apos;re invited</h1>
      {group ? (
        <>
          <p className="text-zinc-400 mb-8">
            Join <span className="text-zinc-200">{group.name}</span> on Story Wars.
          </p>
          <button
            type="button"
            onClick={join}
            disabled={joining}
            className="rounded-xl bg-white text-black font-semibold py-4 disabled:opacity-50"
          >
            {joining ? "Joining…" : "Join group"}
          </button>
        </>
      ) : err ? (
        <p className="text-red-400">{err}</p>
      ) : (
        <p className="text-zinc-500">Loading…</p>
      )}
      {err && group && <p className="text-red-400 mt-4 text-sm">{err}</p>}
      <Link href="/" className="mt-10 text-zinc-500 text-sm">
        Home
      </Link>
    </main>
  );
}
