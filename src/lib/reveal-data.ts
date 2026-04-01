import { createAdminClient } from "@/lib/supabase/admin";
import { signedAudioUrl } from "@/lib/storage-audio";

export async function loadRevealForUser(roundId: string, userId: string) {
  const admin = createAdminClient();
  const { data: round } = await admin.from("rounds").select("*").eq("id", roundId).maybeSingle();
  if (!round) return { error: "not_found" as const };

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", round.group_id)
    .eq("user_id", userId)
    .maybeSingle();
  if (!member) return { error: "forbidden" as const };

  const now = new Date();
  if (now < new Date(round.reveal_at) || round.status !== "revealed") {
    return { error: "not_revealed_yet" as const };
  }

  const { data: stories } = await admin.from("stories").select("*").eq("round_id", roundId);
  const userIds = Array.from(new Set((stories ?? []).map((s) => s.user_id)));
  const { data: profiles } = await admin
    .from("users")
    .select("id, display_name, avatar_url")
    .in("id", userIds);

  const profileById = new Map((profiles ?? []).map((p) => [p.id, p]));

  const ordered = [...(stories ?? [])].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  const withUrls = await Promise.all(
    ordered.map(async (s, index) => {
      const signed = await signedAudioUrl(s.audio_url);
      const p = profileById.get(s.user_id);
      return {
        ...s,
        member_index: index + 1,
        display_name: p?.display_name ?? "Member",
        avatar_url: p?.avatar_url ?? null,
        audio_signed_url: signed,
      };
    })
  );

  return { stories: withUrls, round };
}
