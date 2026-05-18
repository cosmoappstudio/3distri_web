import "server-only";

import { createAnonServerClient } from "@/lib/supabase/anon-server";
import { createServiceClient } from "@/lib/supabase/service";
import type { SiteSettingRow } from "@/types/database";

export async function getPublicSiteSettings(): Promise<Record<string, string>> {
  const supabase = createAnonServerClient();
  if (!supabase) return {};
  const { data, error } = await supabase.from("site_settings").select("key, value");
  if (error) throw error;
  const map: Record<string, string> = {};
  for (const row of data ?? []) {
    if (row.value != null) map[row.key] = row.value;
  }
  return map;
}

export async function getAllSiteSettingsAdmin(): Promise<SiteSettingRow[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .order("key", { ascending: true });
  if (error) throw error;
  return data ?? [];
}
