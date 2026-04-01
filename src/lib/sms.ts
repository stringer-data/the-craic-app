import Twilio from "twilio";

const STOP_SUFFIX = " Reply STOP to opt out.";

export async function sendSMS(to: string, body: string): Promise<{ ok: boolean; sid?: string; error?: string }> {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;
  if (!sid || !token || !from) {
    console.warn("[sms] Twilio not configured; skipping send to", to);
    return { ok: false, error: "twilio_not_configured" };
  }
  const client = Twilio(sid, token);
  const text = body.includes("STOP") ? body : `${body}${STOP_SUFFIX}`;
  try {
    const msg = await client.messages.create({ to, from, body: text });
    return { ok: true, sid: msg.sid };
  } catch (e) {
    const err = e instanceof Error ? e.message : String(e);
    console.error("[sms] send failed", err);
    return { ok: false, error: err };
  }
}
