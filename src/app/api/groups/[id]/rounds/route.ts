import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id: groupId } = await params;
  const admin = createAdminClient();

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", groupId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (!member) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const { data: rounds } = await admin
    .from("rounds")
    .select("*")
    .eq("group_id", groupId)
    .order("created_at", { ascending: false });

  const withPrompts = await Promise.all(
    (rounds ?? []).map(async (r) => {
      let prompt_text: string | null = null;
      if (r.prompt_id) {
        const { data: p } = await admin.from("prompts").select("text").eq("id", r.prompt_id).single();
        prompt_text = p?.text ?? null;
      }
      return { ...r, prompt_text };
    })
  );

  return NextResponse.json({ rounds: withPrompts });
}
