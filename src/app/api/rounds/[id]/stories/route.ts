import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { extFromMime, uploadStoryAudio } from "@/lib/storage-audio";
import { storyExpiryForTier } from "@/lib/round-schedule";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id: roundId } = await params;
  const admin = createAdminClient();

  const { data: round } = await admin.from("rounds").select("*").eq("id", roundId).single();
  if (!round) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", round.group_id)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!member) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  if (round.status !== "open" && round.status !== "upcoming") {
    return NextResponse.json({ error: "round_not_open" }, { status: 400 });
  }

  const now = new Date();
  if (now > new Date(round.submissions_close_at)) {
    return NextResponse.json({ error: "submissions_closed" }, { status: 400 });
  }

  const form = await request.formData();
  const file = form.get("audio");
  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "audio_required" }, { status: 400 });
  }

  const mime = file.type || "application/octet-stream";
  const ext = extFromMime(mime);
  const buf = Buffer.from(await file.arrayBuffer());
  const path = `stories/${roundId}/${user.id}.${ext}`;

  const up = await uploadStoryAudio({ path, bytes: buf, contentType: mime });
  if (up.error) {
    return NextResponse.json({ error: up.error }, { status: 500 });
  }

  const { data: group } = await admin.from("groups").select("subscription_tier").eq("id", round.group_id).single();
  const tier = group?.subscription_tier ?? "free";
  const expiresAt = storyExpiryForTier(new Date(round.reveal_at), tier);

  const durationRaw = form.get("duration_seconds");
  const duration =
    typeof durationRaw === "string" && durationRaw ? parseInt(durationRaw, 10) : null;

  const { data: story, error } = await admin
    .from("stories")
    .upsert(
      {
        round_id: roundId,
        user_id: user.id,
        audio_url: path,
        audio_duration_seconds: duration !== null && Number.isFinite(duration) ? duration : null,
        original_mime_type: mime,
        expires_at: expiresAt?.toISOString() ?? null,
      },
      { onConflict: "round_id,user_id" }
    )
    .select()
    .single();

  if (error || !story) {
    return NextResponse.json({ error: error?.message ?? "save_failed" }, { status: 500 });
  }

  return NextResponse.json({ story });
}
