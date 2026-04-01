import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { extFromMime, uploadGiftVoice } from "@/lib/storage-audio";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: giftId } = await params;
  const admin = createAdminClient();

  const { data: gift } = await admin.from("gifts").select("id").eq("id", giftId).maybeSingle();
  if (!gift) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const form = await request.formData();
  const file = form.get("audio");
  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "audio_required" }, { status: 400 });
  }

  const mime = file.type || "application/octet-stream";
  const ext = extFromMime(mime);
  const buf = Buffer.from(await file.arrayBuffer());
  const path = `gifts/${giftId}/voice.${ext}`;

  const up = await uploadGiftVoice({ path, bytes: buf, contentType: mime });
  if (up.error) {
    return NextResponse.json({ error: up.error }, { status: 500 });
  }

  await admin.from("gifts").update({ voice_message_url: path }).eq("id", giftId);

  return NextResponse.json({ ok: true, path });
}
