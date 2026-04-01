import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST() {
  const secret = process.env.STRIPE_SECRET_KEY;
  const priceId = process.env.STRIPE_PRICE_GIFT;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!secret || !priceId || !appUrl) {
    return NextResponse.json({ error: "stripe_not_configured" }, { status: 501 });
  }

  const stripe = new Stripe(secret);

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/gift/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/gift`,
    metadata: { purpose: "gift" },
    payment_intent_data: {
      metadata: { purpose: "gift" },
    },
  });

  return NextResponse.json({ url: session.url, sessionId: session.id });
}
