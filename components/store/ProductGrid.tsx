import type { ProductRow } from "@/types/database";
import { PackageSearch } from "lucide-react";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: ProductRow[];
  emptyMessage?: string;
};

export function ProductGrid({ products, emptyMessage }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border/80 bg-muted/30 px-6 py-16 text-center">
        <span className="bg-muted text-muted-foreground flex size-14 items-center justify-center rounded-2xl">
          <PackageSearch className="size-7 stroke-[1.5]" aria-hidden />
        </span>
        <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
          {emptyMessage ?? "Henüz yayınlanmış ürün bulunmuyor."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
