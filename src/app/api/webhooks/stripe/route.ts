import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { generateInviteCode } from "@/lib/invite-code";
import { createNextRoundForGroup } from "@/lib/rounds";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !whSecret) {
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  }

  const stripe = new Stripe(secret);
  const sig = request.headers.get("stripe-signature");
  const buf = Buffer.from(await request.arrayBuffer());

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(buf, sig!, whSecret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.metadata?.purpose !== "gift") {
      return NextResponse.json({ received: true });
    }

    const admin = createAdminClient();
    const { data: existing } = await admin
      .from("gifts")
      .select("id")
      .eq("stripe_checkout_session_id", session.id)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ received: true, duplicate: true });
    }

    const piId =
      typeof session.payment_intent === "string"
        ? session.payment_intent
        : session.payment_intent?.id;

    let inviteCode = generateInviteCode();
    for (let i = 0; i < 8; i++) {
      const { data: clash } = await admin.from("groups").select("id").eq("invite_code", inviteCode).maybeSingle();
      if (!clash) break;
      inviteCode = generateInviteCode();
    }

    const expires = new Date();
    expires.setMonth(expires.getMonth() + 12);

    const { data: group, error: gErr } = await admin
      .from("groups")
      .insert({
        name: "My family",
        invite_code: inviteCode,
        subscription_tier: "plus",
        subscription_expires_at: expires.toISOString(),
        timezone: "America/New_York",
      })
      .select()
      .single();

    if (gErr || !group) {
      console.error("webhook group", gErr);
      return NextResponse.json({ error: "group_create_failed" }, { status: 500 });
    }

    const { error: giftErr } = await admin.from("gifts").insert({
      group_id: group.id,
      stripe_payment_intent_id: piId ?? null,
      stripe_checkout_session_id: session.id,
      buyer_email: session.customer_email ?? session.customer_details?.email ?? null,
    });

    if (giftErr) {
      console.error("webhook gift", giftErr);
      return NextResponse.json({ error: "gift_create_failed" }, { status: 500 });
    }

    try {
      await createNextRoundForGroup(group.id);
    } catch (e) {
      console.error("gift round", e);
    }
  }

  return NextResponse.json({ received: true });
}
