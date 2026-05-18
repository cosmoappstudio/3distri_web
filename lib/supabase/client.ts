import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";

function getBrowserSupabaseEnv(): { url: string; anonKey: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
  return { url, anonKey };
}

/** Tarayıcıda yalnızca NEXT_PUBLIC_* kullanılabilir (.env.local → sunucuyu yeniden başlatın). */
export function createClient() {
  const { url, anonKey } = getBrowserSupabaseEnv();
  if (!url || !anonKey) {
    throw new Error(
      "Tarayıcı için NEXT_PUBLIC_SUPABASE_URL ve NEXT_PUBLIC_SUPABASE_ANON_KEY .env.local içinde tanımlı olmalı; kaydettikten sonra npm run dev ile yeniden başlatın.",
    );
  }
  return createBrowserClient<Database>(url, anonKey);
}
