import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateInviteCode } from "@/lib/invite-code";
import { createNextRoundForGroup } from "@/lib/rounds";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const admin = createAdminClient();

  const { data: memberships } = await admin
    .from("group_members")
    .select("group_id, role")
    .eq("user_id", user.id);

  const ids = (memberships ?? []).map((m) => m.group_id);
  if (ids.length === 0) {
    return NextResponse.json({ groups: [] });
  }

  const { data: groups } = await admin.from("groups").select("*").in("id", ids);

  const merged = (groups ?? []).map((g) => ({
    ...g,
    role: memberships?.find((m) => m.group_id === g.id)?.role ?? "member",
  }));

  return NextResponse.json({ groups: merged });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let body: { name?: string; timezone?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const name = body.name?.trim();
  if (!name) return NextResponse.json({ error: "name_required" }, { status: 400 });

  const admin = createAdminClient();
  let inviteCode = generateInviteCode();
  for (let attempt = 0; attempt < 8; attempt++) {
    const { data: existing } = await admin
      .from("groups")
      .select("id")
      .eq("invite_code", inviteCode)
      .maybeSingle();
    if (!existing) break;
    inviteCode = generateInviteCode();
  }

  const { data: group, error } = await admin
    .from("groups")
    .insert({
      name,
      created_by: user.id,
      invite_code: inviteCode,
      timezone: body.timezone || "America/New_York",
    })
    .select()
    .single();

  if (error || !group) {
    return NextResponse.json({ error: error?.message ?? "create_failed" }, { status: 500 });
  }

  await admin.from("group_members").insert({
    group_id: group.id,
    user_id: user.id,
    role: "owner",
  });

  try {
    await createNextRoundForGroup(group.id);
  } catch (e) {
    console.error("createNextRoundForGroup", e);
  }

  return NextResponse.json({ group });
}
