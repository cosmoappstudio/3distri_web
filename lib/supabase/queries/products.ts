import "server-only";

import { createAnonServerClient } from "@/lib/supabase/anon-server";
import { createServiceClient } from "@/lib/supabase/service";
import type { ProductRow } from "@/types/database";

export async function getPublishedProducts(): Promise<ProductRow[]> {
  const supabase = createAnonServerClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getPublishedProductBySlug(
  slug: string,
): Promise<ProductRow | null> {
  const supabase = createAnonServerClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getAllProductsAdmin(): Promise<ProductRow[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getProductByIdAdmin(id: string): Promise<ProductRow | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getProductBySlugAdmin(
  slug: string,
): Promise<ProductRow | null> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function countProductsAdmin(): Promise<number> {
  const supabase = createServiceClient();
  const { count, error } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true });
  if (error) throw error;
  return count ?? 0;
}
