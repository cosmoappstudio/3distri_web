import { z } from "zod";

const emptyToUndefined = (v: unknown) =>
  v === "" || v === null || v === undefined ? undefined : v;

export function createQuoteSchema(minOrder: number) {
  const min = Math.max(1, Math.floor(minOrder));
  return z.object({
    customer_name: z.string().min(2, "Ad soyad zorunludur"),
    customer_email: z.string().email("Geçerli email giriniz"),
    company_name: z.preprocess(emptyToUndefined, z.string().optional()),
    phone: z.preprocess(emptyToUndefined, z.string().optional()),
    product_id: z.preprocess(emptyToUndefined, z.string().uuid().optional()),
    product_name: z.string().min(1, "Ürün adı zorunludur"),
    quantity: z.coerce
      .number()
      .int()
      .min(min, `Minimum ${min} adet sipariş verebilirsiniz`),
    color: z.string().min(1, "Renk seçiniz"),
    notes: z.preprocess(emptyToUndefined, z.string().optional()),
    /** Depolama yolu (bucket); logo veya ek dosya */
    stl_file_url: z.preprocess(emptyToUndefined, z.string().min(1).optional()),
  });
}

export type QuoteFormData = z.infer<ReturnType<typeof createQuoteSchema>>;
