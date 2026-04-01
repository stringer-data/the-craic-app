import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { RecordClient } from "./record-client";

export default async function RecordPage({
  params,
}: {
  params: Promise<{ roundId: string }>;
}) {
  const { roundId } = await params;
  const user = await getSessionUser();
  if (!user) return null;

  const admin = createAdminClient();
  const { data: round } = await admin.from("rounds").select("*").eq("id", roundId).maybeSingle();
  if (!round) notFound();

  const { data: member } = await admin
    .from("group_members")
    .select("id")
    .eq("group_id", round.group_id)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!member) notFound();

  let promptText = "This week’s prompt";
  if (round.prompt_id) {
    const { data: p } = await admin.from("prompts").select("text").eq("id", round.prompt_id).single();
    if (p?.text) promptText = p.text;
  }

  return (
    <main className="px-6 py-10 max-w-md mx-auto">
      <Link href="/app/home" className="text-zinc-500 text-sm mb-6 inline-block">
        ← Home
      </Link>
      <RecordClient roundId={roundId} promptText={promptText} />
    </main>
  );
}
