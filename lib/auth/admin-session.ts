import "server-only";

import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export async function getAdminUser(): Promise<{
  user: User | null;
  isAdmin: boolean;
}> {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    return { user: null, isAdmin: false };
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isAdmin = Boolean(user?.email && user.email === adminEmail);
  return { user: user ?? null, isAdmin };
}
