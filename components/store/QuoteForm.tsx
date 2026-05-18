"use client";

import { useMemo, useState } from "react";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createQuoteSchema,
  type QuoteFormData,
} from "@/lib/validations/quote";
import { LogoUploader } from "./LogoUploader";

const FALLBACK_COLORS = ["Standart", "Siyah", "Beyaz", "Özel renk"] as const;

export type QuoteFormProps = {
  /** Ürün sayfası: sabit ürün; iletişim: genel talep */
  mode?: "product" | "general";
  productId?: string;
  productName?: string;
  colors?: string[];
  /** Site ayarı `quote_min_quantity`; sunucudan iletilir */
  minQuantity: number;
};

export function QuoteForm({
  mode = "product",
  productId,
  productName = "",
  colors = [],
  minQuantity,
}: QuoteFormProps) {
  const min = Math.max(1, Math.floor(minQuantity));
  const cols = colors.length > 0 ? colors : [...FALLBACK_COLORS];

  const schema = useMemo(() => createQuoteSchema(min), [min]);

  const [submitted, setSubmitted] = useState(false);
  const form = useForm<QuoteFormData>({
    resolver: zodResolver(schema) as Resolver<QuoteFormData>,
    defaultValues: {
      customer_name: "",
      customer_email: "",
      company_name: "",
      phone: "",
      product_id:
        mode === "product" && productId ? productId : undefined,
      product_name: mode === "product" ? productName : "",
      quantity: min,
      color: cols[0] ?? "Standart",
      notes: "",
    },
  });

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = async (data: QuoteFormData) => {
    const payload =
      mode === "product" && productId
        ? { ...data, product_id: productId, product_name: productName }
        : { ...data };

    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json: unknown = await res.json();
    if (!res.ok) {
      const msg =
        typeof json === "object" &&
        json !== null &&
        "error" in json &&
        typeof (json as { error: unknown }).error === "string"
          ? (json as { error: string }).error
          : "Gönderilemedi";
      toast.error(msg);
      return;
    }
    const message =
      typeof json === "object" &&
      json !== null &&
      "message" in json &&
      typeof (json as { message: unknown }).message === "string"
        ? (json as { message: string }).message
        : "Talebiniz alındı.";
    toast.success(message);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-muted/30 p-6 text-sm">
        <p className="font-medium text-foreground">Talebiniz alındı.</p>
        <p className="text-muted-foreground mt-2">
          En kısa sürede sizinle iletişime geçeceğiz.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {mode === "general" ? (
        <div className="space-y-2">
          <Label htmlFor="product_name">Ürün veya proje</Label>
          <Input
            id="product_name"
            placeholder="Örn. Özel parça — seri üretim"
            {...register("product_name")}
          />
          {errors.product_name ? (
            <p className="text-destructive text-xs">
              {errors.product_name.message}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="quantity">Miktar (min. {min})</Label>
          <Input
            id="quantity"
            type="number"
            min={min}
            step={1}
            {...register("quantity", { valueAsNumber: true })}
          />
          {errors.quantity ? (
            <p className="text-destructive text-xs">{errors.quantity.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label>Renk</Label>
          {cols.length > 0 ? (
            <Controller
              control={control}
              name="color"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Seçin" />
                  </SelectTrigger>
                  <SelectContent>
                    {cols.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          ) : (
            <Input placeholder="Renk" {...register("color")} />
          )}
          {errors.color ? (
            <p className="text-destructive text-xs">{errors.color.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="customer_name">Ad Soyad</Label>
          <Input id="customer_name" {...register("customer_name")} />
          {errors.customer_name ? (
            <p className="text-destructive text-xs">
              {errors.customer_name.message}
            </p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="customer_email">E-posta</Label>
          <Input
            id="customer_email"
            type="email"
            {...register("customer_email")}
          />
          {errors.customer_email ? (
            <p className="text-destructive text-xs">
              {errors.customer_email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company_name">Firma (opsiyonel)</Label>
          <Input id="company_name" {...register("company_name")} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Telefon (opsiyonel)</Label>
          <Input id="phone" {...register("phone")} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Marka logonuz (opsiyonel)</Label>
        <LogoUploader
          disabled={isSubmitting}
          onPathReady={(path) => {
            if (path === null) {
              setValue("stl_file_url", undefined);
            } else {
              setValue("stl_file_url", path);
            }
          }}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notlar</Label>
        <Textarea id="notes" rows={3} {...register("notes")} />
      </div>

      <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 size-4 animate-spin" />
            Gönderiliyor
          </>
        ) : (
          "Teklif Talebi Gönder"
        )}
      </Button>
    </form>
  );
}
