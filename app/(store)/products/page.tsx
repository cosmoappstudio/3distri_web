import { Suspense } from "react";
import { ProductGrid } from "@/components/store/ProductGrid";
import { ProductFilters } from "@/components/store/ProductFilters";
import { PageHeader } from "@/components/store/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { getPublishedProducts } from "@/lib/supabase/queries/products";
import type { ProductRow } from "@/types/database";

function filterProducts(
  products: ProductRow[],
  materials: string[],
  category: string | undefined,
) {
  let list = products;
  if (materials.length > 0) {
    list = list.filter((p) =>
      materials.some((m) => p.materials?.includes(m)),
    );
  }
  if (category) {
    list = list.filter((p) => p.category === category);
  }
  return list;
}

function categoryValues(products: ProductRow[]): Set<string> {
  const s = new Set<string>();
  for (const p of products) {
    if (p.category) s.add(p.category);
  }
  return s;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ m?: string; cat?: string }>;
}) {
  const sp = await searchParams;
  let products: ProductRow[] = [];
  let error: string | null = null;

  try {
    products = await getPublishedProducts();
  } catch (e) {
    console.error(e);
    error =
      "Ürünler yüklenemedi. Ayarları ve veritabanı bağlantısını kontrol edin.";
  }

  const mats = sp.m?.split(",").filter(Boolean) ?? [];
  const categoriesInCatalog = error ? new Set<string>() : categoryValues(products);
  const catRaw = sp.cat;
  const cat =
    catRaw && categoriesInCatalog.has(catRaw) ? catRaw : undefined;
  const filtered = error ? [] : filterProducts(products, mats, cat);

  const catalog = products.map((p) => ({
    id: p.id,
    materials: p.materials ?? [],
    category: p.category,
  }));

  const emptyMsg =
    products.length === 0
      ? "Henüz vitrinde yayınlanmış ürün yok."
      : "Seçili filtrelere uygun ürün bulunmuyor. Soldaki filtreleri değiştirin veya sıfırlayın.";

  return (
    <div className="mx-auto max-w-6xl px-4 pb-[var(--section-y)] pt-10 sm:px-6 sm:pt-12">
      <PageHeader
        eyebrow="Katalog"
        title="Ürünler"
        description="Toptan 3D baskı ürünleri. Detaya girerek teklif formuyla talebinizi oluşturun."
      />

      <div className="mt-12">
        {error ? (
          <p className="text-destructive text-sm">{error}</p>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,17.5rem)_1fr] lg:items-start xl:gap-12">
            <Suspense
              fallback={
                <Skeleton className="h-72 w-full rounded-2xl lg:sticky lg:top-[4.75rem]" />
              }
            >
              <ProductFilters
                products={catalog}
                totalProductCount={products.length}
              />
            </Suspense>
            <ProductGrid products={filtered} emptyMessage={emptyMsg} />
          </div>
        )}
      </div>
    </div>
  );
}
