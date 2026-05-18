import "server-only";

import { createServiceClient } from "@/lib/supabase/service";
import type { QuoteRow } from "@/types/database";

export async function countQuotes(): Promise<number> {
  const supabase = createServiceClient();
  const { count, error } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true });
  if (error) throw error;
  return count ?? 0;
}

export async function countPendingQuotes(): Promise<number> {
  const supabase = createServiceClient();
  const { count, error } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");
  if (error) throw error;
  return count ?? 0;
}

export async function countQuotesSince(isoDate: string): Promise<number> {
  const supabase = createServiceClient();
  const { count, error } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true })
    .gte("created_at", isoDate);
  if (error) throw error;
  return count ?? 0;
}

export async function listQuotesAdmin(): Promise<QuoteRow[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("quotes")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function listRecentQuotesAdmin(
  limit: number,
): Promise<QuoteRow[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("quotes")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function getQuoteByIdAdmin(id: string): Promise<QuoteRow | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("quotes")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}
