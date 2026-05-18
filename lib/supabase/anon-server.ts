import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicEnv } from "@/lib/env/supabase-public";
import type { Database } from "@/types/database";

function readEnv(): { url: string; key: string } | null {
  const { url: u, anonKey: k } = getSupabasePublicEnv();
  const url = u?.trim();
  const key = k?.trim();
  if (!url || !key) return null;
  return { url, key };
}

/** True when public anon env is present (Server Components / build-time check). */
export function isSupabasePublicConfigured(): boolean {
  return readEnv() !== null;
}

/**
 * Read-only anon client for public data (no cookies). Use in Store Server Components.
 * Returns null when env is missing so pages can render without throwing.
 */
export function createAnonServerClient(): SupabaseClient<
  Database,
  "public"
> | null {
  const env = readEnv();
  if (!env) return null;
  return createClient<Database>(env.url, env.key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
