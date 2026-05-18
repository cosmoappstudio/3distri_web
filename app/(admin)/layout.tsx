import { AdminChrome } from "@/components/admin/AdminChrome";
import { countPendingQuotes } from "@/lib/supabase/queries/quotes";

export default async function AdminGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let pendingCount = 0;
  try {
    pendingCount = await countPendingQuotes();
  } catch {
    pendingCount = 0;
  }

  return <AdminChrome pendingCount={pendingCount}>{children}</AdminChrome>;
}
