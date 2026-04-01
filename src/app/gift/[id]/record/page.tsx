"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { RecordingStudio } from "@/components/RecordingStudio";

export default function GiftRecordPage() {
  const params = useParams();
  const id = String(params.id ?? "");
  const [done, setDone] = useState(false);

  if (!id) return null;

  return (
    <main className="min-h-dvh flex flex-col px-6 py-12 max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Record a message for your family</h1>
      <p className="text-zinc-400 mb-8">
        Tell them why you started this — up to about two minutes.
      </p>
      {done ? (
        <div className="flex flex-col gap-4">
          <p className="text-zinc-200">Voice saved.</p>
          <Link href={`/gift/${id}/invite`} className="rounded-xl bg-white text-black text-center font-semibold py-4">
            Next: invite your family
          </Link>
        </div>
      ) : (
        <RecordingStudio
          promptText="What do you want your family to know before they join?"
          submitUrl={`/api/gifts/${id}/voice`}
          onSubmitted={() => setDone(true)}
        />
      )}
    </main>
  );
}
