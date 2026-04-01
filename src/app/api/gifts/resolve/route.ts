import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id");
  if (!sessionId) {
    return NextResponse.json({ error: "session_id_required" }, { status: 400 });
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ error: "stripe_not_configured" }, { status: 501 });
  }

  const stripe = new Stripe(secret);
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const piId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;

  if (!piId) {
    return NextResponse.json({ error: "no_payment" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: gift } = await admin
    .from("gifts")
    .select("id, group_id")
    .eq("stripe_payment_intent_id", piId)
    .maybeSingle();

  if (!gift) {
    return NextResponse.json({ error: "pending_or_missing" }, { status: 404 });
  }

  return NextResponse.json({ giftId: gift.id, groupId: gift.group_id });
}
