import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { PwaNudge } from "@/components/PwaNudge";
import { ShareInviteButton } from "@/components/ShareInviteButton";

export default async function AppHomePage() {
  const user = await getSessionUser();
  if (!user) return null;

  const admin = createAdminClient();
  const { data: memberships } = await admin
    .from("group_members")
    .select("group_id")
    .eq("user_id", user.id)
    .limit(1);

  const gid = memberships?.[0]?.group_id;
  if (!gid) {
    return (
      <main className="px-6 py-10 max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Welcome</h1>
        <p className="text-zinc-400 mb-8">Create a group to get your first prompt.</p>
        <Link
          href="/app/onboarding"
          className="inline-block rounded-xl bg-white text-black font-semibold py-4 px-6"
        >
          Start a group
        </Link>
      </main>
    );
  }

  const { data: group } = await admin.from("groups").select("name, invite_code").eq("id", gid).single();
  const { data: round } = await admin
    .from("rounds")
    .select("*")
    .eq("group_id", gid)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let promptText: string | null = null;
  if (round?.prompt_id) {
    const { data: p } = await admin.from("prompts").select("text").eq("id", round.prompt_id).single();
    promptText = p?.text ?? null;
  }

  const { data: myStory } = round
    ? await admin
        .from("stories")
        .select("id")
        .eq("round_id", round.id)
        .eq("user_id", user.id)
        .maybeSingle()
    : { data: null };

  const base = process.env.NEXT_PUBLIC_APP_URL ?? "";
  const inviteCode = group?.invite_code ?? "";
  const shareUrl = base ? `${base}/join/${inviteCode}` : `/join/${inviteCode}`;

  const now = new Date();
  const revealAt = round ? new Date(round.reveal_at) : null;
  const canReveal =
    round &&
    round.status === "revealed" &&
    revealAt &&
    now >= revealAt;

  return (
    <main className="px-6 py-10 max-w-md mx-auto flex flex-col gap-8">
      <div>
        <p className="text-zinc-500 text-sm">Your group</p>
        <h1 className="text-2xl font-semibold">{group?.name ?? "Story Wars"}</h1>
      </div>

      {round && promptText && (
        <section className="rounded-2xl border border-zinc-800 p-5 bg-zinc-950">
          <p className="text-xs uppercase tracking-wider text-zinc-500 mb-2">This week</p>
          <p className="text-lg leading-relaxed mb-6">{promptText}</p>
          {!myStory && (round.status === "open" || round.status === "upcoming") && (
            <Link
              href={`/app/record/${round.id}`}
              className="block text-center rounded-xl bg-white text-black font-semibold py-4"
            >
              Record your story
            </Link>
          )}
          {myStory && (
            <p className="text-emerald-400 text-sm">You&apos;ve submitted this round ✓</p>
          )}
          {revealAt && !canReveal && (
            <p className="text-zinc-500 text-sm mt-4">
              Reveal{" "}
              {revealAt.toLocaleString(undefined, { weekday: "long", hour: "numeric", minute: "2-digit" })}
            </p>
          )}
          {canReveal && (
            <Link
              href={`/app/reveal/${round.id}`}
              className="mt-4 block text-center rounded-xl border border-zinc-600 font-semibold py-4"
            >
              Open reveal
            </Link>
          )}
        </section>
      )}

      <ShareInviteButton shareUrl={shareUrl} inviteCode={inviteCode} />

      <PwaNudge show={Boolean(myStory)} />
    </main>
  );
}
