"use client";

import { useRouter } from "next/navigation";
import { RecordingStudio } from "@/components/RecordingStudio";
import { capture } from "@/lib/analytics";

export function RecordClient({
  roundId,
  promptText,
}: {
  roundId: string;
  promptText: string;
}) {
  const router = useRouter();

  return (
    <RecordingStudio
      promptText={promptText}
      submitUrl={`/api/rounds/${roundId}/stories`}
      onSubmitted={() => {
        capture("story_submitted", { round_id: roundId });
        router.push("/app/home");
        router.refresh();
      }}
    />
  );
}
