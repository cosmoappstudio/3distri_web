import { QuoteTable } from "@/components/admin/QuoteTable";
import { listQuotesAdmin } from "@/lib/supabase/queries/quotes";

export default async function AdminQuotesPage() {
  let quotes = null as Awaited<ReturnType<typeof listQuotesAdmin>> | null;
  let error: string | null = null;

  try {
    quotes = await listQuotesAdmin();
  } catch (e) {
    console.error(e);
    error = "Talepler yüklenemedi.";
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Talepler
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Gelen teklif taleplerinin listesi.
        </p>
      </div>

      {error ? (
        <p className="text-destructive text-sm">{error}</p>
      ) : (
        <QuoteTable quotes={quotes ?? []} />
      )}
    </div>
  );
}
