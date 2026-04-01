"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

export default function GiftInvitePage() {
  const params = useParams();
  const id = String(params.id ?? "");
  const [emails, setEmails] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const list = emails.split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
    try {
      const res = await fetch(`/api/gifts/${id}/invites`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emails: list }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Failed");
      setStatus(`Sent ${j.sent} invitation(s).`);
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-dvh flex flex-col px-6 py-12 max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Invite your family</h1>
      <p className="text-zinc-400 mb-8">
        Add emails (comma or newline separated). We&apos;ll send a single link to join — no group name in the message.
      </p>
      <form onSubmit={send} className="flex flex-col gap-4">
        <textarea
          className="rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-3 text-white min-h-[140px]"
          value={emails}
          onChange={(e) => setEmails(e.target.value)}
          placeholder="you@example.com, sibling@example.com"
        />
        {status && <p className="text-sm text-zinc-400">{status}</p>}
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-white text-black font-semibold py-4 disabled:opacity-50"
        >
          {loading ? "Sending…" : "Send invitations"}
        </button>
      </form>
    </main>
  );
}
