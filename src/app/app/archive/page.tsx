import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export default async function ArchivePage() {
  const user = await getSessionUser();
  if (!user) return null;

  const admin = createAdminClient();
  const { data: memberships } = await admin
    .from("group_members")
    .select("group_id")
    .eq("user_id", user.id)
    .limit(1);

  const gid = memberships?.[0]?.group_id;
  if (!gid) {
    return (
      <main className="px-6 py-10 max-w-md mx-auto">
        <p className="text-zinc-400">No rounds yet.</p>
      </main>
    );
  }

  const { data: rounds } = await admin
    .from("rounds")
    .select("id, status, reveal_at, created_at")
    .eq("group_id", gid)
    .eq("status", "revealed")
    .order("created_at", { ascending: false });

  return (
    <main className="px-6 py-10 max-w-md mx-auto flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Archive</h1>
      <ul className="flex flex-col gap-2">
        {(rounds ?? []).map((r) => (
          <li key={r.id}>
            <Link href={`/app/archive/${r.id}`} className="block rounded-xl border border-zinc-800 px-4 py-4">
              <span className="text-zinc-200">
                {new Date(r.reveal_at).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {(rounds ?? []).length === 0 && <p className="text-zinc-500 text-sm">Revealed rounds appear here.</p>}
    </main>
  );
}
