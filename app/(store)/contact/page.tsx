import type { Metadata } from "next";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { QuoteForm } from "@/components/store/QuoteForm";
import { PageHeader } from "@/components/store/PageHeader";
import { parseQuoteMinQuantity } from "@/lib/quote-min-quantity";
import { getPublicSiteSettings } from "@/lib/supabase/queries/settings";

export const metadata: Metadata = {
  title: "İletişim",
};

export default async function ContactPage() {
  let quoteMin = 10;
  try {
    const settings = await getPublicSiteSettings();
    quoteMin = parseQuoteMinQuantity(settings);
  } catch (e) {
    console.error(e);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-[var(--section-y)] pt-10 sm:px-6 sm:pt-12">
      <PageHeader
        eyebrow="Bizimle iletişim"
        title="İletişim"
        description="Teklif ve sipariş için aşağıdaki formu kullanabilir veya ürün sayfalarındaki teklif kartından devam edebilirsiniz. Ana sayfadaki WhatsApp bağlantısı vitrine tanımlı numarayı açar."
      />

      <ul className="text-muted-foreground mt-8 list-none space-y-3 text-sm leading-relaxed">
        <li className="flex gap-3">
          <span className="bg-primary mt-1.5 size-2 shrink-0 rounded-full" />
          <span>
            <Link
              href="/products"
              className="text-primary font-semibold underline-offset-4 hover:underline"
            >
              Ürün kataloğundan
            </Link>
            doğrudan modele bağlı teklif verebilirsiniz.
          </span>
        </li>
      </ul>

      <section id="teklif" className="mt-14 scroll-mt-28">
        <Card className="overflow-hidden rounded-2xl border-border/80 shadow-lg shadow-black/[0.04] dark:shadow-black/40">
          <CardHeader className="border-border/60 bg-muted/30 border-b">
            <CardTitle className="font-heading text-xl font-bold">
              Teklif talebi
            </CardTitle>
            <CardDescription className="text-muted-foreground text-sm leading-relaxed">
              Minimum {quoteMin} adet. Talebiniz yönetim paneline düşer; en geç{" "}
              <span className="text-foreground font-medium">24 saat</span> içinde
              dönüş yapılır.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">
            <QuoteForm mode="general" minQuantity={quoteMin} />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
