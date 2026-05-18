import type { Json } from "@/types/database";
import type { ProductFormData } from "@/lib/validations/product";

export function mergeProductMetadataPriceVariants(
  existing: Json | null | undefined,
  priceVariants: ProductFormData["price_variants"],
): Json {
  const base =
    existing &&
    typeof existing === "object" &&
    !Array.isArray(existing) &&
    existing !== null
      ? { ...(existing as Record<string, unknown>) }
      : {};

  if (priceVariants.length === 0) {
    delete base.price_variants;
  } else {
    base.price_variants = priceVariants.map((v) => ({
      min_quantity: v.min_quantity,
      max_quantity:
        v.max_quantity === undefined || v.max_quantity === null
          ? null
          : v.max_quantity,
      price_per_unit: v.price_per_unit,
    }));
  }
  return base as Json;
}
