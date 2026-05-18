import { StatsCard } from "@/components/admin/StatsCard";
import { QuoteTable } from "@/components/admin/QuoteTable";
import {
  countPendingQuotes,
  countQuotes,
  countQuotesSince,
  listRecentQuotesAdmin,
} from "@/lib/supabase/queries/quotes";
import { countProductsAdmin } from "@/lib/supabase/queries/products";

function startOfWeekMonday(): Date {
  const d = new Date();
  const day = d.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + offset);
  d.setHours(0, 0, 0, 0);
  return d;
}

export default async function AdminDashboardPage() {
  let totalQuotes = 0;
  let pending = 0;
  let week = 0;
  let products = 0;
  let recent = null as Awaited<ReturnType<typeof listRecentQuotesAdmin>> | null;
  let error: string | null = null;

  try {
    const since = startOfWeekMonday().toISOString();
    [totalQuotes, pending, week, products] = await Promise.all([
      countQuotes(),
      countPendingQuotes(),
      countQuotesSince(since),
      countProductsAdmin(),
    ]);
    recent = await listRecentQuotesAdmin(5);
  } catch (e) {
    console.error(e);
    error = "İstatistikler yüklenirken hata oluştu. Ortam değişkenlerini ve Supabase şemasını kontrol edin.";
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Panel
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Talepler ve ürünlerin genel görünümü.
        </p>
      </div>

      {error ? (
        <p className="text-destructive text-sm">{error}</p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Toplam talep" value={totalQuotes} />
        <StatsCard title="Bekleyen" value={pending} />
        <StatsCard
          title="Bu hafta"
          value={week}
          hint="Haftanın ilk gününden (Pazartesi) itibaren"
        />
        <StatsCard title="Toplam ürün" value={products} />
      </div>

      <div>
        <h2 className="mb-3 text-lg font-medium">Son 5 talep</h2>
        <QuoteTable quotes={recent ?? []} />
      </div>
    </div>
  );
}
