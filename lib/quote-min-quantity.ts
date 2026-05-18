/** Teklif formu için site ayarı `quote_min_quantity` (tam sayı, en az 1). */
export function parseQuoteMinQuantity(
  settings: Record<string, string>,
): number {
  const raw = settings.quote_min_quantity?.trim();
  const n = raw ? Number.parseInt(raw, 10) : NaN;
  if (!Number.isFinite(n) || n < 1) return 10;
  return Math.min(n, 1_000_000);
}
