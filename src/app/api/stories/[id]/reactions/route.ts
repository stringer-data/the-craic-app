import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id: storyId } = await params;
  let body: { emoji?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const emoji = body.emoji?.trim();
  if (!emoji) return NextResponse.json({ error: "emoji_required" }, { status: 400 });

  const admin = createAdminClient();
  const { data: story } = await admin.from("stories").select("round_id").eq("id", storyId).maybeSingle();
  if (!story) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const { data: round } = await admin.from("rounds").select("group_id, status, reveal_at").eq("id", story.round_id).single();
  if (!round) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", round.group_id)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!member) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  if (round.status !== "revealed" || new Date() < new Date(round.reveal_at)) {
    return NextResponse.json({ error: "reveal_not_ready" }, { status: 400 });
  }

  const { data: reaction, error } = await admin
    .from("reactions")
    .insert({ story_id: storyId, user_id: user.id, emoji })
    .select()
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ ok: true, duplicate: true });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ reaction });
}
