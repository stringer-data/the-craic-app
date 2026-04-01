import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id: groupId } = await params;
  const admin = createAdminClient();

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", groupId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!member) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const { data: members } = await admin
    .from("group_members")
    .select("user_id, role, joined_at")
    .eq("group_id", groupId);

  const ids = (members ?? []).map((m) => m.user_id);
  const { data: profiles } = await admin
    .from("users")
    .select("id, display_name, avatar_url")
    .in("id", ids);

  const byId = new Map((profiles ?? []).map((p) => [p.id, p]));

  const merged = (members ?? []).map((m) => ({
    ...m,
    display_name: byId.get(m.user_id)?.display_name ?? "Member",
    avatar_url: byId.get(m.user_id)?.avatar_url ?? null,
  }));

  return NextResponse.json({ members: merged });
}
