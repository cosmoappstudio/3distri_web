import type { ProductRow } from "@/types/database";
import type { ProductFormData } from "@/lib/validations/product";
import { MATERIAL_OPTIONS_LIST } from "@/lib/validations/product";
import { parseStoredPriceVariants } from "@/lib/product-price-variants";

const allowedMaterials = new Set<string>(MATERIAL_OPTIONS_LIST);

export function productRowToFormData(row: ProductRow): ProductFormData {
  const variants = parseStoredPriceVariants(row.metadata ?? {}).map((v) => ({
    min_quantity: v.min_quantity,
    max_quantity: v.max_quantity,
    price_per_unit: v.price_per_unit,
  }));

  return {
    name: row.name,
    slug: row.slug,
    short_description: row.short_description ?? "",
    description: row.description ?? "",
    price_per_unit:
      row.price_per_unit != null && row.price_per_unit !== ""
        ? Number(row.price_per_unit)
        : undefined,
    min_order_quantity: row.min_order_quantity ?? 10,
    price_variants: variants,
    category: row.category ?? undefined,
    materials: (row.materials ?? []).filter((m): m is (typeof MATERIAL_OPTIONS_LIST)[number] =>
      allowedMaterials.has(m),
    ) as ProductFormData["materials"],
    colors: row.colors ?? [],
    images: row.images ?? [],
    is_published: Boolean(row.is_published),
    tags: row.tags ?? [],
  };
}
