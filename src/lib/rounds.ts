import { createAdminClient } from "@/lib/supabase/admin";
import { nextRoundWindow } from "@/lib/round-schedule";

export async function createNextRoundForGroup(groupId: string) {
  const admin = createAdminClient();
  const { count, error: countErr } = await admin
    .from("rounds")
    .select("*", { count: "exact", head: true })
    .eq("group_id", groupId);

  if (countErr) throw countErr;

  const weekNum = ((count ?? 0) % 8) + 1;
  const { data: prompt } = await admin
    .from("prompts")
    .select("id")
    .eq("week_number", weekNum)
    .eq("is_onboarding", true)
    .maybeSingle();

  const { promptOpensAt, submissionsCloseAt, revealAt } = nextRoundWindow(new Date());

  const { data: round, error } = await admin
    .from("rounds")
    .insert({
      group_id: groupId,
      prompt_id: prompt?.id ?? null,
      prompt_opens_at: promptOpensAt.toISOString(),
      submissions_close_at: submissionsCloseAt.toISOString(),
      reveal_at: revealAt.toISOString(),
      status: "open",
    })
    .select()
    .single();

  if (error) throw error;
  return round;
}
