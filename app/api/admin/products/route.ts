import { createServiceClient } from "@/lib/supabase/service";
import { mergeProductMetadataPriceVariants } from "@/lib/product-metadata-merge";
import { productFormSchema } from "@/lib/validations/product";
import { requireAdminResponse } from "@/lib/auth/require-admin-api";
import { NextResponse } from "next/server";

export async function GET() {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return NextResponse.json({ data: data ?? [] });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  try {
    const json: unknown = await req.json();
    const parsed = productFormSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Geçersiz veri", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const supabase = createServiceClient();
    const meta = mergeProductMetadataPriceVariants(
      null,
      parsed.data.price_variants,
    );
    const row = {
      slug: parsed.data.slug,
      name: parsed.data.name,
      description: parsed.data.description || null,
      short_description: parsed.data.short_description || null,
      price_per_unit:
        parsed.data.price_per_unit != null
          ? String(parsed.data.price_per_unit)
          : null,
      min_order_quantity: parsed.data.min_order_quantity,
      category: parsed.data.category ?? null,
      materials: parsed.data.materials,
      colors: parsed.data.colors,
      images: parsed.data.images,
      is_published: parsed.data.is_published,
      tags: parsed.data.tags,
      metadata: meta,
    };

    const { data, error } = await supabase
      .from("products")
      .insert(row)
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
