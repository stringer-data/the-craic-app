import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const admin = createAdminClient();
  const { data: gift } = await admin
    .from("gifts")
    .select("*, groups(name, invite_code)")
    .eq("id", id)
    .maybeSingle();

  if (!gift) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const user = await getSessionUser();
  if (user) {
    return NextResponse.json({ gift });
  }

  return NextResponse.json({
    gift: {
      id: gift.id,
      voice_message_url: gift.voice_message_url,
      group_id: gift.group_id,
    },
  });
}
