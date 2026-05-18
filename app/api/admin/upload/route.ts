import { createServiceClient } from "@/lib/supabase/service";
import { requireAdminResponse } from "@/lib/auth/require-admin-api";
import { NextResponse } from "next/server";

const BUCKET = "product-images";
const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(req: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 });
    }

    if (!ALLOWED.includes(file.type)) {
      return NextResponse.json(
        { error: "Sadece JPEG, PNG, WebP veya GIF yükleyin" },
        { status: 400 },
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Dosya 8MB'dan küçük olmalı" },
        { status: 400 },
      );
    }

    const supabase = createServiceClient();
    const safeName = file.name.replace(/\s/g, "-");
    const filename = `${Date.now()}-${safeName}`;
    const buffer = await file.arrayBuffer();

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(filename, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) throw error;

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);

    return NextResponse.json({ url: data.publicUrl });
  } catch (err) {
    console.error("Product image upload error:", err);
    return NextResponse.json({ error: "Yükleme başarısız" }, { status: 500 });
  }
}
