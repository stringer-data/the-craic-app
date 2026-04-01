import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { signedAudioUrl } from "@/lib/storage-audio";

export default async function ArchiveRoundPage({
  params,
}: {
  params: Promise<{ roundId: string }>;
}) {
  const { roundId } = await params;
  const user = await getSessionUser();
  if (!user) return null;

  const admin = createAdminClient();
  const { data: round } = await admin.from("rounds").select("*").eq("id", roundId).maybeSingle();
  if (!round) notFound();

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", round.group_id)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!member) notFound();

  const { data: stories } = await admin.from("stories").select("*").eq("round_id", roundId);
  const ids = Array.from(new Set((stories ?? []).map((s) => s.user_id)));
  const { data: profiles } = await admin.from("users").select("id, display_name").in("id", ids);
  const byId = new Map((profiles ?? []).map((p) => [p.id, p]));

  const withAudio = await Promise.all(
    (stories ?? []).map(async (s) => ({
      ...s,
      display_name: byId.get(s.user_id)?.display_name ?? "Member",
      signed: await signedAudioUrl(s.audio_url),
    }))
  );

  return (
    <main className="px-6 py-10 max-w-md mx-auto flex flex-col gap-6">
      <Link href="/app/archive" className="text-zinc-500 text-sm">
        ← Archive
      </Link>
      <h1 className="text-xl font-semibold">Round</h1>
      <ul className="flex flex-col gap-6">
        {withAudio.map((s) => (
          <li key={s.id} className="rounded-xl border border-zinc-800 p-4">
            <p className="font-medium mb-2">{s.display_name}</p>
            {s.signed && <audio controls src={s.signed} className="w-full" />}
          </li>
        ))}
      </ul>
    </main>
  );
}
