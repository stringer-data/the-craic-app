import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: giftId } = await params;
  let body: { emails?: string[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const emails = (body.emails ?? [])
    .map((e) => e.trim())
    .filter(Boolean);
  if (emails.length === 0) {
    return NextResponse.json({ error: "emails_required" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: gift } = await admin.from("gifts").select("id, group_id").eq("id", giftId).maybeSingle();

  if (!gift?.group_id) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const { data: group } = await admin.from("groups").select("invite_code").eq("id", gift.group_id).single();

  if (!group?.invite_code) {
    return NextResponse.json({ error: "group_missing" }, { status: 500 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const link = `${appUrl}/join/${group.invite_code}`;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!key || !from) {
    return NextResponse.json({ error: "email_not_configured" }, { status: 501 });
  }

  const resend = new Resend(key);
  let sent = 0;
  for (const to of emails) {
    const { error } = await resend.emails.send({
      from,
      to,
      subject: "Someone who loves you started something for your family",
      text: `Open this link to join Story Wars: ${link}`,
    });
    if (!error) sent++;
  }

  return NextResponse.json({ sent, link });
}
