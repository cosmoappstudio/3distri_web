import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { ProductGallery } from "@/components/store/ProductGallery";
import { QuoteForm } from "@/components/store/QuoteForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getPublishedProductBySlug } from "@/lib/supabase/queries/products";
import { parseQuoteMinQuantity } from "@/lib/quote-min-quantity";
import { getPublicSiteSettings } from "@/lib/supabase/queries/settings";
import {
  formatPriceTierRange,
  lowestVariantPrice,
  parseStoredPriceVariants,
} from "@/lib/product-price-variants";
import { formatPrice, cn } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const p = await getPublishedProductBySlug(slug);
    if (!p) return { title: "Ürün bulunamadı" };
    return {
      title: p.name,
      description: p.short_description ?? p.description ?? undefined,
    };
  } catch {
    return { title: "Ürün" };
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let product: Awaited<ReturnType<typeof getPublishedProductBySlug>> = null;

  try {
    product = await getPublishedProductBySlug(slug);
  } catch (e) {
    console.error(e);
  }

  if (!product) notFound();

  let quoteMin = 10;
  try {
    const settings = await getPublicSiteSettings();
    quoteMin = parseQuoteMinQuantity(settings);
  } catch (e) {
    console.error(e);
  }

  const refPrice =
    product.price_per_unit != null && product.price_per_unit !== ""
      ? Number(product.price_per_unit)
      : null;

  const tiers = [...parseStoredPriceVariants(product.metadata ?? {})].sort(
    (a, b) => a.min_quantity - b.min_quantity,
  );
  const tiersLowest = lowestVariantPrice(tiers);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-[var(--section-y)] pt-8 sm:px-6 sm:pt-10">
      <nav
        aria-label="Sayfa konumu"
        className="text-muted-foreground mb-8 flex flex-wrap items-center gap-1 text-sm"
      >
        <Link href="/" className="hover:text-primary transition-colors">
          Anasayfa
        </Link>
        <ChevronRight className="size-3.5 opacity-60" aria-hidden />
        <Link href="/products" className="hover:text-primary transition-colors">
          Ürünler
        </Link>
        <ChevronRight className="size-3.5 opacity-60" aria-hidden />
        <span className="text-foreground line-clamp-1 max-w-[12rem] font-medium sm:max-w-none">
          {product.name}
        </span>
      </nav>

      <Link
        href="/products"
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "text-muted-foreground hover:text-primary -ml-2 mb-8 gap-2 font-medium",
        )}
      >
        <ArrowLeft className="size-4" aria-hidden />
        Kataloga dön
      </Link>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
        <ProductGallery images={product.images ?? []} alt={product.name} />

        <div className="space-y-8">
          <header>
            <h1 className="font-heading text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge className="font-medium" variant="secondary">
                Min. {product.min_order_quantity ?? 10} adet
              </Badge>
              {tiers.length > 0 ? (
                <>
                  <Badge
                    variant="outline"
                    className="border-primary/25 font-medium"
                  >
                    Adete göre birim fiyat
                  </Badge>
                  {tiersLowest != null ? (
                    <Badge
                      variant="outline"
                      className="border-primary/25 font-medium"
                    >
                      en düşük {formatPrice(tiersLowest)} / adet
                    </Badge>
                  ) : null}
                </>
              ) : refPrice != null ? (
                <Badge
                  variant="outline"
                  className="border-primary/25 font-medium"
                >
                  {formatPrice(refPrice)} / adet
                </Badge>
              ) : null}
              {product.category ? (
                <Badge variant="outline">{product.category}</Badge>
              ) : null}
            </div>
          </header>

          <div className="border-border/70 bg-muted/35 rounded-2xl border p-6 text-[0.9375rem] leading-relaxed md:p-8">
            {product.description ? (
              <p className="text-foreground whitespace-pre-wrap">{product.description}</p>
            ) : (
              <p className="text-muted-foreground italic">Açıklama eklenmemiş.</p>
            )}
          </div>

          {tiers.length > 0 ? (
            <div className="border-border overflow-hidden rounded-2xl border shadow-sm">
              <div className="border-border/60 bg-muted/40 border-b px-6 py-4">
                <h2 className="font-heading font-semibold">Adet bazlı birim fiyat</h2>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  Sipariş adedinin düştüğü aralığa göre net fiyat için teklif formundan talep oluşturabilirsiniz;
                  aşağıdaki liste yönergendir.
                </p>
              </div>
              <div className="overflow-x-auto px-4 py-2 sm:px-6">
                <table className="w-full min-w-[18rem] text-sm">
                  <thead>
                    <tr className="border-border/80 text-muted-foreground border-b text-left text-xs uppercase tracking-wide">
                      <th className="pb-3 pr-4 font-medium">Adet aralığı</th>
                      <th className="pb-3 font-medium">Birim fiyatı</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tiers.map((tier) => (
                      <tr
                        key={`${tier.min_quantity}-${tier.max_quantity ?? "oo"}`}
                        className="border-border/50 border-b last:border-0"
                      >
                        <td className="text-foreground py-3 pr-4 font-medium">
                          {formatPriceTierRange(tier)}
                        </td>
                        <td className="text-foreground py-3">{formatPrice(tier.price_per_unit)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {refPrice != null ? (
                <p className="text-muted-foreground border-border/60 border-t px-6 py-3 text-xs">
                  Referans (tek satır gösterim): {formatPrice(refPrice)} / adet
                </p>
              ) : null}
            </div>
          ) : null}

          <Card className="overflow-hidden rounded-2xl border-border/80 shadow-xl shadow-black/[0.05] ring-1 ring-black/[0.04] dark:shadow-black/50 dark:ring-white/10">
            <CardHeader className="space-y-1 border-border/60 bg-gradient-to-br from-muted/70 to-muted/30 border-b pb-6">
              <CardTitle className="font-heading text-xl font-bold">
                Teklif iste
              </CardTitle>
              <CardDescription className="text-muted-foreground text-[0.9375rem] leading-relaxed">
                Formu gönderdiğinizde talebiniz panele düşer; ekibimiz{" "}
                <span className="text-foreground font-medium">24 saate kadar</span>{" "}
                içinde size dönüş yapar (minimum miktar:&nbsp;
                <span className="text-primary font-semibold">{quoteMin} adet</span>).
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 sm:p-8">
              <QuoteForm
                mode="product"
                productId={product.id}
                productName={product.name}
                colors={product.colors ?? []}
                minQuantity={quoteMin}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
