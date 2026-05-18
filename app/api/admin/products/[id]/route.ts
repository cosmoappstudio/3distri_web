import { createServiceClient } from "@/lib/supabase/service";
import { mergeProductMetadataPriceVariants } from "@/lib/product-metadata-merge";
import { productPatchSchema } from "@/lib/validations/product";
import { requireAdminResponse } from "@/lib/auth/require-admin-api";
import type { Database } from "@/types/database";
import { z } from "zod";
import { NextResponse } from "next/server";

type ProductUpdate = Database["public"]["Tables"]["products"]["Update"];

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "Geçersiz id" }, { status: 400 });
  }

  try {
    const json: unknown = await req.json();
    const parsed = productPatchSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Geçersiz veri", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const supabase = createServiceClient();
    const updates: ProductUpdate = {
      updated_at: new Date().toISOString(),
    };

    const p = parsed.data;
    if (p.name !== undefined) updates.name = p.name;
    if (p.slug !== undefined) updates.slug = p.slug;
    if (p.description !== undefined) updates.description = p.description || null;
    if (p.short_description !== undefined) {
      updates.short_description = p.short_description || null;
    }
    if (p.price_per_unit !== undefined) {
      updates.price_per_unit =
        p.price_per_unit != null ? String(p.price_per_unit) : null;
    }
    if (p.min_order_quantity !== undefined) {
      updates.min_order_quantity = p.min_order_quantity;
    }
    if (p.category !== undefined) updates.category = p.category ?? null;
    if (p.materials !== undefined) updates.materials = p.materials;
    if (p.colors !== undefined) updates.colors = p.colors;
    if (p.images !== undefined) updates.images = p.images;
    if (p.is_published !== undefined) updates.is_published = p.is_published;
    if (p.tags !== undefined) updates.tags = p.tags;

    if (p.price_variants !== undefined) {
      const { data: metaRow, error: metaErr } = await supabase
        .from("products")
        .select("metadata")
        .eq("id", id)
        .maybeSingle();
      if (metaErr) throw metaErr;
      updates.metadata = mergeProductMetadataPriceVariants(
        metaRow?.metadata,
        p.price_variants,
      );
    }

    const { data, error } = await supabase
      .from("products")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Bu slug başka bir üründe kullanılıyor" },
          { status: 409 },
        );
      }
      throw error;
    }

    return NextResponse.json({ data });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const { id } = await context.params;
  if (!z.string().uuid().safeParse(id).success) {
    return NextResponse.json({ error: "Geçersiz id" }, { status: 400 });
  }

  try {
    const supabase = createServiceClient();
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
