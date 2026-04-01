"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { capture } from "@/lib/analytics";

type StoryRow = {
  id: string;
  member_index: number;
  display_name: string;
  avatar_url: string | null;
  audio_signed_url: string | null;
};

export function RevealClient({
  initialStories,
  roundId,
}: {
  initialStories: StoryRow[];
  roundId: string;
}) {
  const [index, setIndex] = useState(0);
  const [nameVisible, setNameVisible] = useState(false);
  const [finishedAll, setFinishedAll] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const current = initialStories[index];
  const next = initialStories[index + 1];

  useEffect(() => {
    capture("reveal_opened", { round_id: roundId });
  }, [roundId]);

  useEffect(() => {
    setNameVisible(false);
    const a = audioRef.current;
    if (!a || !current?.audio_signed_url) return;

    a.src = current.audio_signed_url;
    a.load();
    const onEnded = () => setNameVisible(true);
    a.addEventListener("ended", onEnded);

    return () => {
      a.removeEventListener("ended", onEnded);
    };
  }, [current?.audio_signed_url, current?.id]);

  useEffect(() => {
    if (!next?.audio_signed_url) return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "audio";
    link.href = next.audio_signed_url;
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, [next?.audio_signed_url]);

  const advance = useCallback(() => {
    if (index < initialStories.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setFinishedAll(true);
    }
  }, [index, initialStories.length]);

  if (!current) {
    return <p className="text-zinc-500">No stories this week.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-zinc-500">
        Story {index + 1} of {initialStories.length}
      </p>

      <div className="rounded-2xl border border-zinc-800 p-5 bg-zinc-950">
        <p className="text-lg mb-4">
          {!nameVisible ? `Member ${current.member_index}` : current.display_name}
        </p>
        {nameVisible && current.avatar_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={current.avatar_url} alt="" className="w-16 h-16 rounded-full mb-4" />
        )}
        <audio ref={audioRef} controls className="w-full" />
      </div>

      {nameVisible && !finishedAll && (
        <button
          type="button"
          onClick={advance}
          className="rounded-xl bg-white text-black font-semibold py-4"
        >
          {index < initialStories.length - 1 ? "Next story" : "Done"}
        </button>
      )}

      {finishedAll && (
        <ReactionTray stories={initialStories} roundId={roundId} />
      )}
    </div>
  );
}

function ReactionTray({ stories, roundId }: { stories: StoryRow[]; roundId: string }) {
  const emojis = ["❤️", "😂", "🙏", "✨"];
  const [picked, setPicked] = useState<Record<string, string>>({});

  async function react(storyId: string, emoji: string) {
    await fetch(`/api/stories/${storyId}/reactions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emoji }),
    });
    setPicked((p) => ({ ...p, [storyId]: emoji }));
    capture("reaction_added", { story_id: storyId, round_id: roundId, emoji });
  }

  return (
    <div className="flex flex-col gap-6 mt-4">
      <p className="text-zinc-400 text-sm">Leave a reaction</p>
      {stories.map((s) => (
        <div key={s.id} className="flex flex-wrap gap-2 items-center border-t border-zinc-800 pt-4">
          <span className="text-sm text-zinc-500 w-full">{s.display_name}</span>
          {emojis.map((e) => (
            <button
              key={e}
              type="button"
              className={`text-2xl p-2 rounded-lg ${
                picked[s.id] === e ? "bg-zinc-800" : "bg-zinc-900"
              }`}
              onClick={() => react(s.id, e)}
            >
              {e}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
