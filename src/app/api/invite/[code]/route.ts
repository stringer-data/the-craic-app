import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const admin = createAdminClient();
  const { data: group, error } = await admin
    .from("groups")
    .select("id, name, invite_code")
    .eq("invite_code", code.toUpperCase())
    .maybeSingle();

  if (error || !group) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  return NextResponse.json({
    groupId: group.id,
    name: group.name,
    inviteCode: group.invite_code,
  });
}
