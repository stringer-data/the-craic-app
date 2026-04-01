import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { loadRevealForUser } from "@/lib/reveal-data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id: roundId } = await params;

  const result = await loadRevealForUser(roundId, user.id);

  if ("error" in result) {
    if (result.error === "not_found") return NextResponse.json({ error: "not_found" }, { status: 404 });
    if (result.error === "forbidden") return NextResponse.json({ error: "forbidden" }, { status: 403 });
    return NextResponse.json({ error: "not_revealed_yet" }, { status: 403 });
  }

  return NextResponse.json(result);
}
