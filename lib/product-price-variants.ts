import type { Json } from "@/types/database";

/** metadata.price_variants içinde saklanır */
export type StoredPriceVariant = {
  min_quantity: number;
  max_quantity: number | null;
  price_per_unit: number;
};

function toNonNegativeNumber(v: unknown): number | null {
  const n =
    typeof v === "number"
      ? v
      : typeof v === "string"
        ? Number(v)
        : Number.NaN;
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function parseStoredPriceVariants(meta: Json): StoredPriceVariant[] {
  if (
    !meta ||
    typeof meta !== "object" ||
    meta === null ||
    Array.isArray(meta)
  ) {
    return [];
  }
  const raw = (meta as Record<string, unknown>).price_variants;
  if (!Array.isArray(raw)) return [];

  const out: StoredPriceVariant[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const o = item as Record<string, unknown>;

    const minN = toNonNegativeNumber(o.min_quantity);
    if (minN === null || !Number.isInteger(minN) || minN < 1) continue;

    let maxExclusive: number | null = null;
    if (
      o.max_quantity !== undefined &&
      o.max_quantity !== null &&
      o.max_quantity !== ""
    ) {
      const mx = toNonNegativeNumber(o.max_quantity);
      if (
        mx === null ||
        !Number.isInteger(mx) ||
        mx < minN
      ) {
        continue;
      }
      maxExclusive = mx;
    }

    const price = toNonNegativeNumber(o.price_per_unit);
    if (price === null) continue;

    out.push({
      min_quantity: minN,
      max_quantity: maxExclusive,
      price_per_unit: price,
    });
  }
  return out;
}

/** Varyantlardaki en düşük birim fiyatı */
export function lowestVariantPrice(variants: StoredPriceVariant[]): number | null {
  if (variants.length === 0) return null;
  return Math.min(...variants.map((v) => v.price_per_unit));
}

/** Müşteri arayüzünde gösterim (örn. 100–500 adet veya 1000+ adet). */
export function formatPriceTierRange(v: StoredPriceVariant): string {
  if (v.max_quantity == null) return `${v.min_quantity}+ adet`;
  return `${v.min_quantity} – ${v.max_quantity} adet`;
}
