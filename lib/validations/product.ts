import { z } from "zod";

const MATERIAL_OPTIONS = ["PLA", "PETG", "ABS", "TPU", "Reçine"] as const;

const emptyToQtyNull = (v: unknown) =>
  v === "" || v === null || v === undefined ? null : v;

export const priceVariantFormSchema = z.object({
  min_quantity: z.coerce.number().int().min(1, "Minimum 1 olmalı"),
  max_quantity: z.preprocess(
    emptyToQtyNull,
    z.coerce.number().int().min(1).nullable(),
  ),
  price_per_unit: z.coerce.number().min(0, "Negatif olamaz"),
});

export type PriceVariantFormRow = z.infer<typeof priceVariantFormSchema>;

const productFormObjectSchema = z.object({
  name: z.string().min(1, "Ürün adı zorunludur"),
  slug: z
    .string()
    .min(1, "Slug zorunludur")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Sadece küçük harf, rakam ve tire"),
  short_description: z
    .string()
    .max(200, "En fazla 200 karakter")
    .optional()
    .or(z.literal("")),
  description: z.string().optional().or(z.literal("")),
  price_per_unit: z.coerce.number().min(0).optional(),
  min_order_quantity: z.coerce.number().int().min(1).default(10),
  /** Adet bazlı birim fiyat dilimleri; boş ise yalnızca referans fiyat kullanılır */
  price_variants: z.array(priceVariantFormSchema).default([]),
  category: z.preprocess(
    (v) => (v === "" ? undefined : v),
    z.string().optional(),
  ),
  materials: z.array(z.enum(MATERIAL_OPTIONS)).default([]),
  colors: z.array(z.string().min(1)).default([]),
  images: z.array(z.string().url()).max(5).default([]),
  is_published: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
});

type TierRefinePayload = {
  price_variants: PriceVariantFormRow[];
  /** PATCH’te iletilmezse ilk dilim / min. sipariş çapraz doğrulaması atlanır */
  min_order_quantity?: number;
};

const priceVariantsIssuePath = ["price_variants"] as const;

function refinePriceVariants(data: TierRefinePayload, ctx: z.RefinementCtx) {
  const tiers = [...data.price_variants];
  if (tiers.length === 0) return;

  tiers.sort((a, b) => a.min_quantity - b.min_quantity);

  for (let i = 0; i < tiers.length; i++) {
    const t = tiers[i];
    if (
      t?.max_quantity != null &&
      t.min_quantity != null &&
      t.max_quantity < t.min_quantity
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Üst adet (max), alt adetten küçük olamaz.",
        path: [...priceVariantsIssuePath],
      });
      return;
    }
    const isLast = i === tiers.length - 1;
    if (!isLast && t?.max_quantity == null) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "Üst limiti olmayan dilim yalnızca son sıradaki dilimde olabilir; ara dilimlerde max adeti girin.",
        path: [...priceVariantsIssuePath],
      });
      return;
    }
  }

  for (let i = 1; i < tiers.length; i++) {
    const prev = tiers[i - 1]!;
    const cur = tiers[i]!;
    if (prev.max_quantity == null) break;
    if (cur.min_quantity <= prev.max_quantity) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Adet dilimleri çakışmamalı. ${prev.max_quantity + 1} ve üzeri için sıradaki satırın min adeti en az ${prev.max_quantity + 1} olmalı.`,
        path: [...priceVariantsIssuePath],
      });
      return;
    }
  }

  if (typeof data.min_order_quantity !== "number") return;

  const first = tiers[0];
  if (first && first.min_quantity > data.min_order_quantity) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message:
        "İlk fiyat diliminin min adeti, ürünün minimum sipariş adedinden büyük olamaz.",
      path: [...priceVariantsIssuePath],
    });
  }
}

export const productFormSchema = productFormObjectSchema.superRefine(
  (data, ctx) => {
    refinePriceVariants(
      {
        price_variants: data.price_variants,
        min_order_quantity: data.min_order_quantity,
      },
      ctx,
    );
  },
);

/**
 * PATCH — Zod refinement’lı şema üzerinde `.partial()` kullanılamaz; önce plain object.partial(), sonra refine.
 */
export const productPatchSchema = productFormObjectSchema
  .partial()
  .extend({
    slug: z
      .string()
      .min(1)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .optional(),
    name: z.string().min(1).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.price_variants === undefined) return;
    refinePriceVariants(
      {
        price_variants: data.price_variants,
        min_order_quantity: data.min_order_quantity,
      },
      ctx,
    );
  });

export type ProductFormData = z.infer<typeof productFormSchema>;

export const MATERIAL_OPTIONS_LIST = [...MATERIAL_OPTIONS];
