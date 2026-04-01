import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id: roundId } = await params;
  const admin = createAdminClient();

  const { data: round } = await admin.from("rounds").select("group_id").eq("id", roundId).maybeSingle();
  if (!round) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", round.group_id)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!member) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const { data: story } = await admin
    .from("stories")
    .select("*")
    .eq("round_id", roundId)
    .eq("user_id", user.id)
    .maybeSingle();

  return NextResponse.json({ story: story ?? null });
}
