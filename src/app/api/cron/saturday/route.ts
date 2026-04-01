import { NextRequest, NextResponse } from "next/server";
import { verifyCron } from "@/lib/cron-auth";
import { runSaturdayReminderCron } from "@/lib/cron-handlers";

export async function GET(request: NextRequest) {
  if (!verifyCron(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const result = await runSaturdayReminderCron();
  return NextResponse.json(result);
}
