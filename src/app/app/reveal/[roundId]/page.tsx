import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { loadRevealForUser } from "@/lib/reveal-data";
import { RevealClient } from "./reveal-client";

export default async function RevealPage({
  params,
}: {
  params: Promise<{ roundId: string }>;
}) {
  const { roundId } = await params;
  const user = await getSessionUser();
  if (!user) return null;

  const result = await loadRevealForUser(roundId, user.id);

  if ("error" in result) {
    if (result.error === "not_found") notFound();
    return (
      <main className="px-6 py-10 max-w-md mx-auto">
        <p className="text-zinc-400">
          {result.error === "not_revealed_yet"
            ? "Stories aren’t ready yet."
            : "You don’t have access to this reveal."}
        </p>
        <Link href="/app/home" className="mt-6 inline-block text-white underline">
          Back home
        </Link>
      </main>
    );
  }

  return (
    <main className="px-6 py-10 max-w-md mx-auto">
      <Link href="/app/home" className="text-zinc-500 text-sm mb-6 inline-block">
        ← Home
      </Link>
      <RevealClient initialStories={result.stories} roundId={roundId} />
    </main>
  );
}
