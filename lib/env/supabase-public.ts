import "server-only";

import { pickPublicFromProcess } from "@/lib/env/supabase-public-process";

/**
 * Supabase ortak URL / anon key — `process.env` üzerinden okunur.
 * `.env.local` vb. `next.config.ts` içinde birleştirilip process.env'e yazılır.
 */

let warnedMissingKeys = false;

export function getSupabasePublicEnv(): {
  url: string | undefined;
  anonKey: string | undefined;
} {
  const url = pickPublicFromProcess(
    "NEXT_PUBLIC_SUPABASE_URL",
    "SUPABASE_URL",
  );
  const anonKey = pickPublicFromProcess(
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    "SUPABASE_ANON_KEY",
  );

  if (
    process.env.NODE_ENV === "development" &&
    (!url || !anonKey) &&
    !warnedMissingKeys
  ) {
    warnedMissingKeys = true;
    console.warn(
      "[supabase-env] NEXT_PUBLIC_SUPABASE_URL veya NEXT_PUBLIC_SUPABASE_ANON_KEY eksik. `.env.local` proje kökünde (`package.json` yanında) olmalı; `unset NEXT_PUBLIC_SUPABASE_URL NEXT_PUBLIC_SUPABASE_ANON_KEY` ile shell çakışmasını kaldırıp sunucuyu yeniden başlatın.",
    );
  }

  return { url, anonKey };
}
