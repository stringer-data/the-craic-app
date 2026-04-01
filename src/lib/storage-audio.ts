import { createAdminClient } from "@/lib/supabase/admin";

const BUCKET = "audio";

export async function uploadStoryAudio(params: {
  path: string;
  bytes: Buffer;
  contentType: string;
}): Promise<{ path: string; error?: string }> {
  const admin = createAdminClient();
  const { error } = await admin.storage.from(BUCKET).upload(params.path, params.bytes, {
    contentType: params.contentType,
    upsert: true,
  });
  if (error) return { path: params.path, error: error.message };
  return { path: params.path };
}

export async function signedAudioUrl(storagePath: string, expiresIn = 3600): Promise<string | null> {
  const admin = createAdminClient();
  const { data, error } = await admin.storage.from(BUCKET).createSignedUrl(storagePath, expiresIn);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}

export async function uploadGiftVoice(params: {
  path: string;
  bytes: Buffer;
  contentType: string;
}): Promise<{ error?: string }> {
  const admin = createAdminClient();
  const { error } = await admin.storage.from(BUCKET).upload(params.path, params.bytes, {
    contentType: params.contentType,
    upsert: true,
  });
  if (error) return { error: error.message };
  return {};
}

export function extFromMime(mime: string): string {
  if (mime.includes("mp4") || mime.includes("m4a") || mime.includes("aac")) return "m4a";
  if (mime.includes("webm")) return "webm";
  if (mime.includes("mpeg") || mime.includes("mp3")) return "mp3";
  return "bin";
}
