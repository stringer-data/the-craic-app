import { createAdminClient } from "@/lib/supabase/admin";
import { createNextRoundForGroup } from "@/lib/rounds";
import { sendSMS } from "@/lib/sms";

const PREFIX = "Story Wars:";

export async function runFridayCron() {
  const admin = createAdminClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const { data: groups } = await admin.from("groups").select("id");

  let roundsCreated = 0;
  let smsSent = 0;

  for (const g of groups ?? []) {
    const { data: latest } = await admin
      .from("rounds")
      .select("*")
      .eq("group_id", g.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (latest?.status === "revealed") {
      await createNextRoundForGroup(g.id);
      roundsCreated++;
    }

    const { data: round } = await admin
      .from("rounds")
      .select("id")
      .eq("group_id", g.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!round) continue;

    const link = `${appUrl}/app/record/${round.id}`;
    const { data: memberships } = await admin.from("group_members").select("user_id").eq("group_id", g.id);
    const userIds = (memberships ?? []).map((m) => m.user_id);
    if (userIds.length === 0) continue;

    const { data: users } = await admin
      .from("users")
      .select("id, phone, sms_opted_out")
      .in("id", userIds);

    for (const u of users ?? []) {
      if (!u.phone || u.sms_opted_out) continue;
      const body = `${PREFIX} This week's prompt is waiting. ${link}`;
      const r = await sendSMS(u.phone, body);
      if (r.ok) {
        smsSent++;
        await admin.from("notification_log").insert({
          user_id: u.id,
          channel: "sms",
          type: "friday_prompt",
          status: "sent",
        });
      }
    }
  }

  return { roundsCreated, smsSent };
}

export async function runSaturdayReminderCron() {
  return runNonSubmitterReminder(
    "saturday_reminder",
    `${PREFIX} There's still time to add your story this week. `
  );
}

export async function runSundayReminderCron() {
  return runNonSubmitterReminder(
    "sunday_reminder",
    `${PREFIX} Stories close tonight. Tap to record yours. `
  );
}

async function runNonSubmitterReminder(type: string, prefixBody: string) {
  const admin = createAdminClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const { data: rounds } = await admin
    .from("rounds")
    .select("id, group_id, submissions_close_at")
    .in("status", ["open", "upcoming"]);

  let smsSent = 0;

  for (const round of rounds ?? []) {
    const now = new Date();
    if (now > new Date(round.submissions_close_at)) continue;

    const { data: stories } = await admin.from("stories").select("user_id").eq("round_id", round.id);
    const submitted = new Set((stories ?? []).map((s) => s.user_id));

    const { data: memberships } = await admin.from("group_members").select("user_id").eq("group_id", round.group_id);
    const link = `${appUrl}/app/record/${round.id}`;

    for (const m of memberships ?? []) {
      if (submitted.has(m.user_id)) continue;
      const { data: u } = await admin
        .from("users")
        .select("phone, sms_opted_out")
        .eq("id", m.user_id)
        .single();
      if (!u?.phone || u.sms_opted_out) continue;
      const r = await sendSMS(u.phone, `${prefixBody}${link}`);
      if (r.ok) {
        smsSent++;
        await admin.from("notification_log").insert({
          user_id: m.user_id,
          channel: "sms",
          type,
          status: "sent",
        });
      }
    }
  }

  return { smsSent };
}

export async function runSundayCloseCron() {
  const admin = createAdminClient();
  const now = new Date().toISOString();
  const { data: updated } = await admin
    .from("rounds")
    .update({ status: "closed" })
    .lte("submissions_close_at", now)
    .in("status", ["open", "upcoming"])
    .select("id");

  return { closed: updated?.length ?? 0 };
}

export async function runMondayCron() {
  const admin = createAdminClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const now = new Date().toISOString();

  const { data: candidates } = await admin
    .from("rounds")
    .select("id, group_id")
    .lte("reveal_at", now)
    .eq("status", "closed");

  const rounds = candidates ?? [];
  for (const r of rounds) {
    await admin.from("rounds").update({ status: "revealed" }).eq("id", r.id);
  }

  const roundIds = rounds.map((r) => r.id);
  if (roundIds.length > 0) {
    await admin.from("stories").update({ is_revealed: true }).in("round_id", roundIds);
  }

  let smsSent = 0;
  for (const r of rounds) {
    const { data: memberships } = await admin.from("group_members").select("user_id").eq("group_id", r.group_id);
    const link = `${appUrl}/app/reveal/${r.id}`;

    for (const m of memberships ?? []) {
      const { data: u } = await admin
        .from("users")
        .select("phone, sms_opted_out")
        .eq("id", m.user_id)
        .single();
      if (!u?.phone || u.sms_opted_out) continue;
      const res = await sendSMS(u.phone, `${PREFIX} This week's stories are ready. ${link}`);
      if (res.ok) {
        smsSent++;
        await admin.from("notification_log").insert({
          user_id: m.user_id,
          channel: "sms",
          type: "monday_reveal",
          status: "sent",
        });
      }
    }
  }

  return { revealed: rounds.length, smsSent };
}

export async function runDailyExpiryCron() {
  const admin = createAdminClient();
  const now = new Date().toISOString();
  const { data: expired } = await admin
    .from("stories")
    .select("id")
    .lte("expires_at", now)
    .not("expires_at", "is", null);

  const ids = (expired ?? []).map((s) => s.id);
  if (ids.length === 0) return { deleted: 0 };

  await admin.from("reactions").delete().in("story_id", ids);
  const { error } = await admin.from("stories").delete().in("id", ids);
  if (error) {
    console.error("expiry delete", error);
    return { deleted: 0, error: error.message };
  }

  return { deleted: ids.length };
}
