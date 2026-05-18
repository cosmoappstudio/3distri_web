"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useFieldArray, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  productFormSchema,
  type ProductFormData,
  MATERIAL_OPTIONS_LIST,
} from "@/lib/validations/product";
import { slugify } from "@/lib/utils";
import { ImageUploader } from "./ImageUploader";

type ProductFormProps = {
  mode: "new" | "edit";
  productId?: string;
  defaultValues: ProductFormData;
};

export function ProductForm({ mode, productId, defaultValues }: ProductFormProps) {
  const router = useRouter();
  const [slugManual, setSlugManual] = useState(mode === "edit");
  const [colorDraft, setColorDraft] = useState("");

  const form = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema) as Resolver<ProductFormData>,
    defaultValues,
  });

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "price_variants",
  });

  const slugField = register("slug");

  /* eslint-disable react-hooks/incompatible-library -- RHF watch ile canlı slug önizlemesi */
  const name = watch("name");
  const colors = watch("colors") ?? [];
  const shortDesc = watch("short_description") ?? "";
  const minOrderQty = watch("min_order_quantity") ?? 10;
  /* eslint-enable react-hooks/incompatible-library */

  useEffect(() => {
    if (!slugManual) {
      setValue("slug", slugify(name), { shouldValidate: true });
    }
  }, [name, slugManual, setValue]);

  const shortLen = useMemo(() => shortDesc.length, [shortDesc]);

  async function onSubmit(data: ProductFormData) {
    try {
      const url =
        mode === "new"
          ? "/api/admin/products"
          : `/api/admin/products/${productId ?? ""}`;
      const method = mode === "new" ? "POST" : "PATCH";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json: unknown = await res.json();
      if (!res.ok) {
        const msg =
          typeof json === "object" &&
          json !== null &&
          "error" in json &&
          typeof (json as { error: unknown }).error === "string"
            ? (json as { error: string }).error
            : "Kayıt başarısız";
        toast.error(msg);
        return;
      }
      toast.success("Ürün kaydedildi.");
      if (mode === "new" && typeof json === "object" && json !== null && "data" in json) {
        const d = (json as { data: { id?: string } }).data;
        if (d?.id) router.push(`/admin/products/${d.id}`);
        else router.push("/admin/products");
      } else {
        router.refresh();
      }
    } catch {
      toast.error("Bir hata oluştu.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="name">Ürün adı</Label>
          <Input id="name" {...register("name")} />
          {errors.name ? (
            <p className="text-destructive text-xs">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            name={slugField.name}
            ref={slugField.ref}
            onBlur={slugField.onBlur}
            onChange={(e) => {
              setSlugManual(true);
              slugField.onChange(e);
            }}
          />
          <p className="text-muted-foreground text-xs">
            URL için kısa ad. Ürün adından otomatik üretilir; düzenlerseniz otomatik güncelleme durur.
          </p>
          {errors.slug ? (
            <p className="text-destructive text-xs">{errors.slug.message}</p>
          ) : null}
        </div>

        <div className="space-y-2 md:col-span-2">
          <div className="flex justify-between gap-2">
            <Label htmlFor="short_description">Kısa açıklama</Label>
            <span className="text-muted-foreground text-xs">{shortLen} / 200</span>
          </div>
          <Input id="short_description" maxLength={200} {...register("short_description")} />
          {errors.short_description ? (
            <p className="text-destructive text-xs">
              {errors.short_description.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="description">Açıklama</Label>
          <Textarea id="description" rows={5} {...register("description")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="price_per_unit">Referans birim fiyatı (₺)</Label>
          <Input
            id="price_per_unit"
            type="number"
            min={0}
            step="0.01"
            {...register("price_per_unit", { valueAsNumber: true })}
          />
          <p className="text-muted-foreground text-xs">
            Fiyat dilimi yoksa vitrin ve özet kartlarda bu fiyat kullanılır.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="min_order_quantity">Minimum sipariş adedi</Label>
          <Input
            id="min_order_quantity"
            type="number"
            min={1}
            step={1}
            {...register("min_order_quantity", { valueAsNumber: true })}
          />
          {errors.min_order_quantity ? (
            <p className="text-destructive text-xs">
              {errors.min_order_quantity.message}
            </p>
          ) : null}
        </div>

        <div className="border-border bg-muted/20 md:col-span-2 space-y-4 rounded-xl border p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Adete göre fiyat dilimleri</p>
              <p className="text-muted-foreground mt-1 max-w-xl text-xs leading-relaxed">
                Dilim ekleyerek adet aralığına göre birim fiyat tanımlayın. Üst adet boşsa
                o satır &quot;ve üzeri&quot; anlamına gelir; üst limitsiz dilim yalnızca
                listenin en altında olabilir.
              </p>
            </div>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={isSubmitting}
              className="gap-2 shrink-0"
              onClick={() =>
                append({
                  min_quantity: Math.max(1, Number(minOrderQty) || 1),
                  max_quantity: null,
                  price_per_unit: 0,
                })
              }
            >
              <Plus className="size-4" />
              Dilim ekle
            </Button>
          </div>

          {typeof errors.price_variants?.message === "string" ? (
            <p className="text-destructive text-xs">{errors.price_variants.message}</p>
          ) : null}

          {fields.length === 0 ? (
            <p className="text-muted-foreground py-2 text-sm">
              Dilim eklenmezse vitrin tek referans birim fiyatı ile gösterilir.
            </p>
          ) : (
            <div className="space-y-3">
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="grid gap-3 rounded-lg border border-border bg-background p-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end"
                >
                  <div className="space-y-1">
                    <Label className="text-xs">Min. adet</Label>
                    <Input
                      type="number"
                      min={1}
                      step={1}
                      {...register(`price_variants.${index}.min_quantity`, {
                        valueAsNumber: true,
                      })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Max. adet (ops.)</Label>
                    <Controller
                      control={control}
                      name={`price_variants.${index}.max_quantity`}
                      render={({ field: f }) => (
                        <Input
                          type="number"
                          min={1}
                          step={1}
                          placeholder="Sınırsız"
                          value={f.value === null || f.value === undefined ? "" : f.value}
                          onChange={(e) => {
                            const raw = e.target.value;
                            if (raw === "") {
                              f.onChange(null);
                              return;
                            }
                            const n = Number(raw);
                            f.onChange(Number.isFinite(n) ? Math.trunc(n) : null);
                          }}
                        />
                      )}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Birim fiyat (₺)</Label>
                    <Input
                      type="number"
                      min={0}
                      step="0.01"
                      {...register(`price_variants.${index}.price_per_unit`, {
                        valueAsNumber: true,
                      })}
                    />
                  </div>
                  <div className="flex justify-end sm:pb-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Dilim ${index + 1} sil`}
                      disabled={isSubmitting}
                      onClick={() => remove(index)}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="category">Kategori</Label>
          <Input id="category" {...register("category")} placeholder="Örn. Parça" />
        </div>
      </div>

      <div className="space-y-3">
        <Label>Materyaller</Label>
        <Controller
          control={control}
          name="materials"
          render={({ field }) => (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {MATERIAL_OPTIONS_LIST.map((m) => {
                const set = new Set(field.value ?? []);
                const checked = set.has(m);
                return (
                  <label key={m} className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(c) => {
                        const next = new Set(field.value ?? []);
                        if (c === true) next.add(m);
                        else next.delete(m);
                        field.onChange(Array.from(next));
                      }}
                    />
                    {m}
                  </label>
                );
              })}
            </div>
          )}
        />
        {errors.materials ? (
          <p className="text-destructive text-xs">{errors.materials.message}</p>
        ) : null}
      </div>

      <div className="space-y-3">
        <Label>Renkler</Label>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              className="bg-secondary text-secondary-foreground inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs"
              onClick={() =>
                setValue(
                  "colors",
                  colors.filter((x) => x !== c),
                  { shouldValidate: true },
                )
              }
            >
              {c}
              <span aria-hidden>×</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            value={colorDraft}
            onChange={(e) => setColorDraft(e.target.value)}
            placeholder="Örn. Koyu mavi"
          />
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const v = colorDraft.trim();
              if (!v) return;
              if (colors.includes(v)) {
                setColorDraft("");
                return;
              }
              setValue("colors", [...colors, v], { shouldValidate: true });
              setColorDraft("");
            }}
          >
            Renk ekle
          </Button>
        </div>
        {errors.colors ? (
          <p className="text-destructive text-xs">{errors.colors.message}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label>Görseller (en fazla 5)</Label>
        <Controller
          control={control}
          name="images"
          render={({ field }) => (
            <ImageUploader
              urls={field.value ?? []}
              onChange={field.onChange}
              disabled={isSubmitting}
            />
          )}
        />
        {errors.images ? (
          <p className="text-destructive text-xs">{errors.images.message}</p>
        ) : null}
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border p-4">
        <div>
          <p className="text-sm font-medium">Yayınla</p>
          <p className="text-muted-foreground text-xs">
            Kapalıyken mağazada görünmez.
          </p>
        </div>
        <Controller
          control={control}
          name="is_published"
          render={({ field }) => (
            <Switch checked={field.value} onCheckedChange={field.onChange} />
          )}
        />
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Kaydediliyor
          </>
        ) : (
          "Kaydet"
        )}
      </Button>
    </form>
  );
}
