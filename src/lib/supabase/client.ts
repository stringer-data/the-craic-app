"use client";

import { createBrowserClient } from "@supabase/ssr";

function requireSupabaseBrowserEnv(): { url: string; anonKey: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) {
    throw new Error(
      "Supabase is not configured. Create a file named .env.local in the project root and set:\n\n" +
        "  NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co\n" +
        "  NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key\n\n" +
        "Copy both from Supabase Dashboard → Project Settings → API.\n" +
        "Then stop and restart `npm run dev` so Next.js picks up the new variables."
    );
  }
  return { url, anonKey };
}

export function createBrowserSupabase() {
  const { url, anonKey } = requireSupabaseBrowserEnv();
  return createBrowserClient(url, anonKey);
}
