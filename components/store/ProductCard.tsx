import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  lowestVariantPrice,
  parseStoredPriceVariants,
} from "@/lib/product-price-variants";
import { formatPrice, cn } from "@/lib/utils";
import type { ProductRow } from "@/types/database";

function firstImage(images: string[] | null): string | null {
  if (!images?.length) return null;
  return images[0] ?? null;
}

function parsePrice(price: string | null): number | null {
  if (price == null || price === "") return null;
  const n = Number(price);
  return Number.isFinite(n) ? n : null;
}

type ProductCardProps = {
  product: ProductRow;
};

export function ProductCard({ product }: ProductCardProps) {
  const img = firstImage(product.images);
  const refPrice = parsePrice(product.price_per_unit);
  const minQty = product.min_order_quantity ?? 10;

  const variants = [...parseStoredPriceVariants(product.metadata)].sort(
    (a, b) => a.min_quantity - b.min_quantity,
  );
  const variantFloor = lowestVariantPrice(variants);
  const hasTiers = variants.length > 0;

  return (
    <Card className="group border-border/70 hover:border-primary/30 flex flex-col overflow-hidden rounded-2xl pt-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
        {img ? (
          <Image
            src={img}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="text-muted-foreground flex h-full items-center justify-center text-xs">
            Görsel yok
          </div>
        )}
        {product.category ? (
          <Badge
            variant="secondary"
            className="bg-background/90 text-foreground border-border pointer-events-none absolute left-3 top-3 font-medium backdrop-blur-sm"
          >
            {product.category}
          </Badge>
        ) : null}
      </div>
      <CardHeader className="space-y-2 pb-2 pt-5">
        <CardTitle className="font-heading line-clamp-2 text-lg leading-snug font-semibold tracking-tight">
          {product.name}
        </CardTitle>
        <CardDescription className="line-clamp-2 leading-relaxed">
          {product.short_description || product.description || "—"}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="font-medium">
            Min. {minQty} adet
          </Badge>
          {hasTiers ? (
            <>
              <Badge variant="outline" className="border-primary/35 font-medium">
                Adete göre fiyat
              </Badge>
              {variantFloor != null ? (
                <Badge variant="outline" className="border-primary/20 font-medium">
                  en düşük {formatPrice(variantFloor)} / adet
                </Badge>
              ) : null}
            </>
          ) : refPrice != null ? (
            <Badge variant="outline" className="border-primary/20 font-medium">
              {formatPrice(refPrice)} / adet
            </Badge>
          ) : null}
        </div>
      </CardContent>
      <CardFooter className="border-border/50 mt-auto border-t pt-4">
        <Link
          href={`/products/${product.slug}`}
          className={cn(
            buttonVariants(),
            "h-10 w-full justify-center gap-1.5 rounded-xl font-semibold shadow-sm",
          )}
        >
          Ürün &amp; teklif
          <ArrowUpRight className="size-4 opacity-80" aria-hidden />
        </Link>
      </CardFooter>
    </Card>
  );
}
