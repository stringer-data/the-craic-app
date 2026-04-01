"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "recording" | "preview" | "submitted";

const MAX_MS = 120_000;

export function RecordingStudio({
  promptText,
  submitUrl,
  onSubmitted,
}: {
  promptText: string;
  submitUrl: string;
  onSubmitted?: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState("audio/webm");
  const [blob, setBlob] = useState<Blob | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const cleanupStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  useEffect(() => {
    return () => {
      stopTimer();
      cleanupStream();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const formatTime = (ms: number) => {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, "0")}`;
  };

  const startRecording = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const preferred =
        MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : "";
      const rec = preferred
        ? new MediaRecorder(stream, { mimeType: preferred })
        : new MediaRecorder(stream);
      mediaRecorderRef.current = rec;
      chunksRef.current = [];
      setMimeType(rec.mimeType || "audio/webm");
      rec.ondataavailable = (e) => {
        if (e.data.size) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const b = new Blob(chunksRef.current, { type: rec.mimeType });
        setBlob(b);
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const url = URL.createObjectURL(b);
        setAudioUrl(url);
        setPhase("preview");
        cleanupStream();
      };
      startTimeRef.current = Date.now();
      setElapsed(0);
      timerRef.current = setInterval(() => {
        const e = Date.now() - startTimeRef.current;
        setElapsed(e);
        if (e >= MAX_MS) {
          rec.stop();
          stopTimer();
        }
      }, 250);
      rec.start(500);
      setPhase("recording");
    } catch (e) {
      setError("Microphone access is needed to record.");
      console.error(e);
    }
  }, [audioUrl]);

  const stopRecording = useCallback(() => {
    stopTimer();
    mediaRecorderRef.current?.stop();
    mediaRecorderRef.current = null;
  }, []);

  const submit = useCallback(async () => {
    if (!blob) return;
    setSubmitting(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("audio", blob, `story.${mimeType.includes("webm") ? "webm" : "m4a"}`);
      fd.append("duration_seconds", String(Math.round(elapsed / 1000)));
      const res = await fetch(submitUrl, { method: "POST", body: fd });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || res.statusText);
      }
      setPhase("submitted");
      onSubmitted?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Submit failed");
    } finally {
      setSubmitting(false);
    }
  }, [blob, mimeType, submitUrl, elapsed, onSubmitted]);

  if (phase === "submitted") {
    return (
      <div className="flex flex-col gap-6 text-center py-8">
        <p className="text-2xl font-semibold">Your story is in ✓</p>
        <p className="text-zinc-400">Reveal drops Monday morning.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <p className="text-lg leading-relaxed text-center px-2">{promptText}</p>

      {phase === "idle" && (
        <button
          type="button"
          onClick={startRecording}
          className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 text-lg font-medium ring-2 ring-zinc-700 hover:bg-zinc-200 active:scale-[0.98]"
        >
          Tap to record
        </button>
      )}

      {phase === "recording" && (
        <div className="flex flex-col items-center gap-4">
          <div className="text-3xl font-mono tabular-nums">{formatTime(elapsed)}</div>
          <button
            type="button"
            onClick={stopRecording}
            className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-red-600 text-white text-lg font-medium animate-pulse"
          >
            Tap to stop
          </button>
        </div>
      )}

      {phase === "preview" && audioUrl && (
        <div className="flex flex-col gap-4">
          <audio controls src={audioUrl} className="w-full" />
          <button
            type="button"
            onClick={submit}
            disabled={submitting}
            className="rounded-xl bg-white px-4 py-3 text-zinc-900 font-semibold disabled:opacity-50"
          >
            {submitting ? "Submitting…" : "Submit story"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (audioUrl) URL.revokeObjectURL(audioUrl);
              setAudioUrl(null);
              setBlob(null);
              setElapsed(0);
              setPhase("idle");
            }}
            className="text-sm text-zinc-400 underline"
          >
            Record again
          </button>
        </div>
      )}

      {error && <p className="text-red-400 text-center text-sm">{error}</p>}
    </div>
  );
}
